import { Instagram, Facebook, Youtube, MapPin, Mail, Phone, Clock } from "lucide-react";

export const CORPORATE_OFFICE_ADDRESS_LINES = [
  "C, 213-C, Commercial Broadway,",
  "Phase-08, DHA, Lahore, Pakistan,",
  "54800",
] as const;

export const CORPORATE_OFFICE_ADDRESS = CORPORATE_OFFICE_ADDRESS_LINES.join(" ");

function ExploreCityIcon() {
  return (
    <svg className="footer-explore-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3L15 6.5V18H9V6.5L12 3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M4.5 18V10.5L9 8.5V18" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M15 10.5L19.5 12V18" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M2.5 20.5C6.5 18.8 11.5 19.2 15.5 20.3C17.8 20.9 20 20.6 21.5 19.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 8.5V13.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function ExplorePaymentIcon() {
  return (
    <svg className="footer-explore-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 9.5H21" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 14.5H11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16.5" cy="14.5" r="1.75" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function ExploreLocationIcon() {
  return (
    <svg className="footer-explore-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 3.5V6M12 18V20.5M3.5 12H6M18 12H20.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M14.8 9.2L13.1 13.1L9.2 14.8L10.9 10.9L14.8 9.2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function ExploreDeveloperIcon() {
  return (
    <svg className="footer-explore-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 19.5H20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6.5 19.5V5.5L12 3.5L17.5 5.5V19.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 3.5V19.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6.5 9.5H17.5M6.5 14H17.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

const EXPLORE_LINKS = [
  { label: "Developer", href: "/developer", Icon: ExploreDeveloperIcon },
  { label: "The City", href: "/the-city", Icon: ExploreCityIcon },
  { label: "Location", href: "/location", Icon: ExploreLocationIcon },
  { label: "Payment Plan", href: "/payment-plan", Icon: ExplorePaymentIcon },
] as const;

function WhatsAppIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  {
    name: "WhatsApp",
    href: "https://wa.me/923111777558",
    Icon: WhatsAppIcon,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/royalswisscity",
    Icon: Instagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/royalswisscitylhr",
    Icon: Facebook,
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@royalswisscity",
    Icon: Youtube,
  },
] as const;

export function FooterAddress() {
  return (
    <p className="footer-address">
      <strong>Corporate Office:</strong> {CORPORATE_OFFICE_ADDRESS}
    </p>
  );
}

export function FooterSocials({ iconSize = 14 }: { iconSize?: number }) {
  return (
    <div className="footer-socials">
      {SOCIAL_LINKS.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          title={name}
          aria-label={name}
        >
          <span className="footer-social-circle">
            <Icon size={iconSize} />
          </span>
        </a>
      ))}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="walk-footer luxury-grid-footer reveal-section">
      <div className="footer-grid">
        {/* Column 1: Brand Overview */}
        <div className="footer-col footer-col--brand">
          <h3 className="footer-col-heading footer-col-heading--brand footer-col-heading--lined">
            ROYAL SWISS CITY
            <span className="footer-heading-dash" aria-hidden="true" />
          </h3>
          <p className="footer-brand-desc">
            Pakistan&apos;s premier master-planned gated residential and commercial community on Lahore&apos;s Ravi Riverfront corridor, engineered by{" "}
            <span className="nowrap-brand">HABIB RAFIQ CONSTRUCTION PVT LTD.</span>
          </p>
          <b className="footer-brand-tagline">Where life happens.</b>
        </div>

        {/* Column 2: Explore */}
        <div className="footer-col footer-col--explore">
          <h3 className="footer-col-heading footer-col-heading--lined">
            EXPLORE
            <span className="footer-heading-dash" aria-hidden="true" />
          </h3>
          <ul className="footer-col-links">
            {EXPLORE_LINKS.map(({ label, href, Icon }) => (
              <li key={href}>
                <a href={href}>
                  <Icon />
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className="footer-col footer-col--contact">
          <h3 className="footer-col-heading footer-col-heading--lined">
            CONTACT
            <span className="footer-heading-dash" aria-hidden="true" />
          </h3>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={13} className="footer-contact-icon" />
              <span>
                {CORPORATE_OFFICE_ADDRESS_LINES[0]}
                <br />
                {CORPORATE_OFFICE_ADDRESS_LINES[1]}
                <br />
                {CORPORATE_OFFICE_ADDRESS_LINES[2]}
              </span>
            </li>
            <li>
              <Mail size={13} className="footer-contact-icon" />
              <a href="mailto:info@royalswisscity.com">info@royalswisscity.com</a>
            </li>
            <li>
              <Phone size={13} className="footer-contact-icon" />
              <a href="tel:+9242111777588">042 111 777 588</a>
            </li>
            <li>
              <Clock size={13} className="footer-contact-icon" />
              <span>Mon – Sat: 10:00 AM – 7:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar: Copyright, Small Logo & Socials on the Same Level */}
      <div className="footer-bottom-bar">
        <span className="footer-copyright">
          © 2026 Copyright: <strong>Royal Swiss City</strong> ·{" "}
          <span className="nowrap-brand">HABIB RAFIQ CONSTRUCTION PVT LTD</span>
        </span>

        <div className="footer-bottom-logo">
          <a href="/" aria-label="Royal Swiss City Home">
            <img
              src="/logo.webp?v=2"
              alt="Royal Swiss City Logo"
              width={38}
              height={38}
              loading="lazy"
            />
          </a>
        </div>

        <FooterSocials iconSize={14} />
      </div>
    </footer>
  );
}

export default SiteFooter;
