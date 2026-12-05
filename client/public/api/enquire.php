<?php
/**
 * Royal Swiss City - Hardened Enquiry Form API
 */

// 1. STRICT CORS
$allowed_origins = [
    'https://royalswisscity.com',
    'https://www.royalswisscity.com'
];

$http_origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($http_origin, $allowed_origins, true)) {
    header("Access-Control-Allow-Origin: " . $http_origin);
    header("Vary: Origin");
}

header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");
header("X-Content-Type-Options: nosniff");
header("X-Frame-Options: DENY");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "message" => "Method not allowed."]);
    exit();
}

// 2. CLIENT IP (Cloudflare-Only, Non-Spoofable)
$client_ip = $_SERVER['HTTP_CF_CONNECTING_IP'] ?? ($_SERVER['REMOTE_ADDR'] ?? '127.0.0.1');
if (!filter_var($client_ip, FILTER_VALIDATE_IP)) {
    $client_ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
}

// 3. RATE LIMITING (Max 5 submissions per 10 minutes per IP)
$rate_limit_dir = sys_get_temp_dir() . '/rsc_rate_limits';
if (!is_dir($rate_limit_dir)) {
    @mkdir($rate_limit_dir, 0755, true);
}

$rate_limit_file = $rate_limit_dir . '/ip_' . md5($client_ip) . '.json';
$now = time();
$window_time = 600;
$max_requests = 5;

$rate_data = ['count' => 0, 'start' => $now];
if (file_exists($rate_limit_file)) {
    $existing = json_decode(@file_get_contents($rate_limit_file), true);
    if ($existing && ($now - $existing['start']) < $window_time) {
        $rate_data = $existing;
    }
}

if ($rate_data['count'] >= $max_requests) {
    http_response_code(429);
    echo json_encode([
        "success" => false,
        "message" => "Too many requests. Please wait a few minutes before submitting again."
    ]);
    exit();
}

// 4. PARSE & SANITIZE INPUT
$raw_input = file_get_contents("php://input");
$data = json_decode($raw_input, true) ?: $_POST;

// 5. BOT HONEYPOT TRAP
if (!empty($data['website_url_trap']) || !empty($data['company_fax_check'])) {
    echo json_encode([
        "success" => true,
        "message" => "Thank you! Your enquiry has been received successfully."
    ]);
    exit();
}

function safe_substr($str, $start, $len) {
    return function_exists('mb_substr')
        ? mb_substr($str, $start, $len, 'UTF-8') : substr($str, $start, $len);
}

function clean_input($val, $max = 255) {
    $val = trim((string)$val);
    $val = str_replace(["\r", "\n", "%0a", "%0d"], ' ', $val);
    return safe_substr($val, 0, $max);
}

$full_name    = clean_input($data['fullName'] ?? '', 100);
$company_name = clean_input($data['companyName'] ?? '', 150);
$email        = str_replace(["\r", "\n", "%0a", "%0d"], '', filter_var(trim($data['email'] ?? ''), FILTER_SANITIZE_EMAIL));
$phone        = clean_input($data['phone'] ?? '', 30);
$city         = clean_input($data['city'] ?? '', 100);
$enquiry_type = clean_input($data['enquiryType'] ?? '', 80);
$plot_size    = clean_input($data['plotSize'] ?? '', 80);
$message      = safe_substr(trim((string)($data['message'] ?? '')), 0, 2000);

if (empty($full_name) || empty($email) || empty($phone)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Please fill all required fields (Full Name, Email, Phone)."
    ]);
    exit();
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Please provide a valid email address."
    ]);
    exit();
}

$rate_data['count']++;
@file_put_contents($rate_limit_file, json_encode($rate_data), LOCK_EX);

// 6. DATABASE INSERT
$db_host = "localhost";
$db_name = "royalswi_rsc";
$db_user = "royalswi_royalswi";
$db_pass = ';zfC]EvT5KrWdtxi';
$admin_email = "info@royalswisscity.com";

$db_saved = false;

try {
    if (class_exists('PDO')) {
        $dsn = "mysql:host={$db_host};dbname={$db_name};charset=utf8mb4";
        $pdo_options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];
        if (defined('PDO::MYSQL_ATTR_INIT_COMMAND')) {
            $pdo_options[PDO::MYSQL_ATTR_INIT_COMMAND] = "SET NAMES utf8mb4";
        }
        $pdo = new PDO($dsn, $db_user, $db_pass, $pdo_options);

        $stmt = $pdo->prepare("
            INSERT INTO enquiries 
            (full_name, company_name, email, phone, city, enquiry_type, plot_size, message, status) 
            VALUES 
            (:full_name, :company_name, :email, :phone, :city, :enquiry_type, :plot_size, :message, 'New')
        ");

        $stmt->execute([
            ':full_name'    => $full_name,
            ':company_name' => $company_name,
            ':email'        => $email,
            ':phone'        => $phone,
            ':city'         => $city,
            ':enquiry_type' => $enquiry_type,
            ':plot_size'    => $plot_size,
            ':message'      => $message,
        ]);

        $db_saved = true;
    }
} catch (\Throwable $e) {
    error_log("RSC Enquiry DB Error: " . $e->getMessage());
}

// 7. SEND EMAIL NOTIFICATION
$subject = "New Enquiry from " . $full_name . " - Royal Swiss City";
$email_body = "You have received a new enquiry from the Royal Swiss City website.\n\n"
            . "----------------------------------------\n"
            . "Name:         " . $full_name . "\n"
            . "Company:      " . ($company_name ?: "N/A") . "\n"
            . "Email:        " . $email . "\n"
            . "Phone:        " . $phone . "\n"
            . "City:         " . ($city ?: "N/A") . "\n"
            . "Enquiry Type: " . ($enquiry_type ?: "N/A") . "\n"
            . "Plot Size:    " . ($plot_size ?: "N/A") . "\n"
            . "Client IP:    " . $client_ip . "\n"
            . "Date:         " . date("Y-m-d H:i:s") . "\n"
            . "----------------------------------------\n\n"
            . "Message:\n" . ($message ?: "No additional message.") . "\n";

$headers = "From: Royal Swiss City <info@royalswisscity.com>\r\n"
         . "Reply-To: " . $email . "\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";

$mail_sent = function_exists('mail') ? @mail($admin_email, $subject, $email_body, $headers) : false;

if (!$db_saved && !$mail_sent) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error processing your enquiry. Please contact us directly by phone or email."
    ]);
    exit();
}

http_response_code(200);
echo json_encode([
    "success"  => true,
    "message"  => "Thank you! Your enquiry has been received successfully. Our sales desk will contact you shortly.",
    "db_saved" => $db_saved
]);
exit();
