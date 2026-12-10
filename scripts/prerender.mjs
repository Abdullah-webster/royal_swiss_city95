import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const publicDistDir = path.resolve(rootDir, "dist/public");
const indexHtmlPath = path.resolve(publicDistDir, "index.html");
const prerenderDir = path.resolve(publicDistDir, "_prerender");

if (!fs.existsSync(indexHtmlPath)) {
  console.error("prerender.mjs: dist/public/index.html not found.");
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexHtmlPath, "utf8");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function replaceMetaName(html, name, content) {
  const escaped = escapeHtml(content);
  const regex = new RegExp(`(<meta\\s+name=["']${name}["']\\s+content=["'])[^"']*(["']\\s*/?>)`, "i");
  if (regex.test(html)) {
    return html.replace(regex, `$1${escaped}$2`);
  }
  return html;
}

function replaceMetaProperty(html, prop, content) {
  const escaped = escapeHtml(content);
  const regex = new RegExp(`(<meta\\s+property=["']${prop}["']\\s+content=["'])[^"']*(["']\\s*/?>)`, "i");
  if (regex.test(html)) {
    return html.replace(regex, `$1${escaped}$2`);
  }
  return html;
}

function replaceLinkHref(html, rel, href) {
  const escaped = escapeHtml(href);
  const regex = new RegExp(`(<link\\s+rel=["']${rel}["']\\s+href=["'])[^"']*(["']\\s*/?>)`, "i");
  if (regex.test(html)) {
    return html.replace(regex, `$1${escaped}$2`);
  }
  return html;
}

const routes = [
  {
    slug: "home",
    outFile: indexHtmlPath,
    title: "Royal Swiss City Lahore | Official Portal | HABIB RAFIQ CONSTRUCTION PVT LTD",
    description:
      "Official website of Royal Swiss City Lahore by HABIB RAFIQ CONSTRUCTION PVT LTD. Explore luxury residential plots (3.5 & 5 Marla) on Ravi Riverfront with an official 4-year installment plan.",
    keywords:
      "Royal Swiss City Lahore, Royal Swiss City, residential plots Lahore, 3.5 Marla, 5 Marla, HABIB RAFIQ CONSTRUCTION PVT LTD, payment plan, Ravi Riverfront",
    canonical: "https://royalswisscity.com/",
    h1: "ROYAL SWISS CITY",
    bodyHtml: `
      <main>
        <header>
          <nav aria-label="Primary Navigation">
            <a href="/">Home</a>
            <a href="/developer">Developer</a>
            <a href="/the-city">The City</a>
            <a href="/location">Location</a>
            <a href="/payment-plan">Payment Plan</a>
            <a href="/faq">FAQs</a>
            <a href="/enquire">Contact Us</a>
          </nav>
        </header>
        <section>
          <h1>ROYAL SWISS CITY</h1>
          <p>Ravi Riverfront, Lahore, Pakistan — Master-planned gated residential community by HABIB RAFIQ CONSTRUCTION PVT LTD offering 3.5 Marla and 5 Marla residential plots on an official 4-year installment plan.</p>
        </section>
      </main>`,
  },
  {
    slug: "developer",
    outFile: path.resolve(prerenderDir, "developer.html"),
    title: "Developer & Builder | HABIB RAFIQ CONSTRUCTION PVT LTD - Royal Swiss City",
    description:
      "Royal Swiss City is engineered and built by HABIB RAFIQ CONSTRUCTION PVT LTD. Over 60 years of national infrastructure leadership, engineering, and trust.",
    keywords:
      "HABIB RAFIQ CONSTRUCTION PVT LTD, HRL, Shahid Rafiq, Sohaib Shahid Rafiq, Khawaja Shahzeb Akram, Royal Swiss City developer",
    canonical: "https://royalswisscity.com/developer",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      name: "HABIB RAFIQ CONSTRUCTION PVT LTD",
      alternateName: ["HABIB RAFIQ CONSTRUCTION PVT LTD", "HRL", "Habib Rafiq"],
      url: "https://royalswisscity.com/developer",
      description:
        "HABIB RAFIQ CONSTRUCTION PVT LTD is the official engineering and infrastructure developer behind Royal Swiss City Lahore.",
    },
    h1: "Generations of Vision, Engineering & Trust",
    bodyHtml: `
      <main>
        <section>
          <h1>Generations of Vision, Engineering &amp; Trust</h1>
          <p>Over six decades of civil infrastructure leadership steering Pakistan's premier national urban developments by HABIB RAFIQ CONSTRUCTION PVT LTD, led by Chairman Shahid Rafiq, CEO Sohaib Shahid Rafiq, and Royal Swiss City Director Khawaja Shahzeb Akram.</p>
          <h2>Six Decades of National Engineering Milestones</h2>
          <h2>Landmarks That Shaped Pakistan</h2>
        </section>
      </main>`,
  },
  {
    slug: "the-city",
    outFile: path.resolve(prerenderDir, "the-city.html"),
    title: "Master Plan & World-Class Amenities | Royal Swiss City Lahore",
    description:
      "Discover sustainable urban master planning at Royal Swiss City Lahore. Gated security, solar energy grid, civic infrastructure, and green community parks.",
    keywords:
      "Master plan Royal Swiss City, amenities, solar grid, 40 feet roads, eco-friendly community, Ravi Riverfront, HABIB RAFIQ CONSTRUCTION PVT LTD",
    canonical: "https://royalswisscity.com/the-city",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "RealEstateListing",
      name: "The City - Royal Swiss City Lahore",
      url: "https://royalswisscity.com/the-city",
      description:
        "Discover sustainable urban master planning at Royal Swiss City Lahore. Gated security, solar energy grid, civic infrastructure, and green community parks.",
    },
    h1: "The City — Royal Swiss City Lahore",
    bodyHtml: `
      <main>
        <section>
          <h1>The City — Royal Swiss City Lahore</h1>
          <p>Master-planned gated residential community on Lahore's Ravi Riverfront featuring wide boulevards, solar energy infrastructure, Grand Jamia Mosque, healthcare, schools, and over 40% green open spaces.</p>
        </section>
      </main>`,
  },
  {
    slug: "payment-plan",
    outFile: path.resolve(prerenderDir, "payment-plan.html"),
    title: "Royal Swiss City Lahore Payment Plan & Installment Schedule (2026)",
    description:
      "View the official Royal Swiss City Lahore payment plans. 4-year monthly installment schedules for 3.5 Marla (PKR 1,850,000) & 5 Marla (PKR 2,500,000) residential plots.",
    keywords:
      "Royal Swiss City payment plan, installment schedule 2026, plot prices lahore, 3.5 marla price, 5 marla installment, 4 years payment plan, down payment",
    canonical: "https://royalswisscity.com/payment-plan",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What plot sizes are available in Royal Swiss City Lahore?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Royal Swiss City Lahore offers residential plots in 3.5 Marla (PKR 1,850,000) and 5 Marla (PKR 2,500,000) on an official 4-year installment plan.",
          },
        },
        {
          "@type": "Question",
          name: "Are flexible installment plans available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, all residential plots are available on a 4-year schedule with 48 monthly installments following down payment, 45-day confirmation, and allocation.",
          },
        },
      ],
    },
    h1: "Royal Swiss City Lahore — Payment Plan",
    bodyHtml: `
      <main>
        <section>
          <h1>Royal Swiss City Lahore — Payment Plan</h1>
          <p>Pre-launch residential plots by HABIB RAFIQ CONSTRUCTION PVT LTD: 3.5 Marla (PKR 1,850,000, PKR 250,000 down payment, PKR 25,000/month) and 5 Marla (PKR 2,500,000, PKR 350,000 down payment, PKR 33,000/month) on an official 4-year (48-month) installment schedule with 10% upfront payment discount.</p>
        </section>
      </main>`,
  },
  {
    slug: "location",
    outFile: path.resolve(prerenderDir, "location.html"),
    title: "Royal Swiss City Lahore Location Map & Access Routes | Ravi Riverfront",
    description:
      "Official location map for Royal Swiss City Lahore on Ravi Riverfront. Access route details, drive-times from Lahore Ring Road, M2 Motorway, and City Center.",
    keywords:
      "Royal Swiss City location, location map, Ravi Riverfront lahore, Lahore Ring Road access, M2 motorway interchange, drive time lahore, Sharaqpur road",
    canonical: "https://royalswisscity.com/location",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Place",
      name: "Royal Swiss City Lahore",
      url: "https://royalswisscity.com/location",
      description:
        "Official location map for Royal Swiss City Lahore on Ravi Riverfront with direct access from Lahore Ring Road SL-3 and M-2 Motorway.",
    },
    h1: "Location & Connectivity",
    bodyHtml: `
      <main>
        <section>
          <h1>Location &amp; Connectivity</h1>
          <p>Prime Ravi Riverfront setting by HABIB RAFIQ CONSTRUCTION PVT LTD with signal-free transit to Lahore Ring Road SL-3 Interchange (5 mins), Sharaqpur Sharif Interchange (8 mins), M-2 Motorway (10 mins), and Allama Iqbal International Airport (25 mins).</p>
        </section>
      </main>`,
  },
  {
    slug: "faq",
    outFile: path.resolve(prerenderDir, "faq.html"),
    title: "FAQ & Buyer Knowledge Base - Royal Swiss City Lahore | HABIB RAFIQ CONSTRUCTION PVT LTD",
    description:
      "Find verified answers to common questions about Royal Swiss City Lahore. Explore 3.5 Marla and 5 Marla residential plots, 4-year payment plans, legal approvals, and HABIB RAFIQ CONSTRUCTION PVT LTD development milestones.",
    keywords:
      "Royal Swiss City FAQ, frequently asked questions, royal swiss city plots, lahore gated community, property investment lahore",
    canonical: "https://royalswisscity.com/faq",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      name: "Royal Swiss City Lahore FAQs",
      url: "https://royalswisscity.com/faq",
      description:
        "Verified answers to common questions about Royal Swiss City Lahore master plan, plot sizes, installment payment schedules, and HABIB RAFIQ CONSTRUCTION PVT LTD.",
    },
    h1: "Frequently Asked Questions.",
    bodyHtml: `
      <main>
        <section>
          <h1>Frequently Asked Questions.</h1>
          <p>Everything you need to know about Royal Swiss City Lahore — plot categories (3.5 &amp; 5 Marla), 4-year installment plans, location connectivity, and HABIB RAFIQ CONSTRUCTION PVT LTD's 60-year development legacy.</p>
        </section>
      </main>`,
  },
  {
    slug: "enquire",
    outFile: path.resolve(prerenderDir, "enquire.html"),
    title: "Enquire About Royal Swiss City Lahore Plots | Payment Plans & Investment Info",
    description:
      "Contact Royal Swiss City for 3.5 Marla (PKR 1,850,000) and 5 Marla (PKR 2,500,000) residential plot inquiries. Official 4-year payment plans by HABIB RAFIQ CONSTRUCTION PVT LTD.",
    keywords:
      "Royal Swiss City inquiry, plot prices, payment plan, contact Royal Swiss City, 3.5 marla, 5 marla, booking information",
    canonical: "https://royalswisscity.com/enquire",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Royal Swiss City Lahore",
      url: "https://royalswisscity.com/enquire",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Sales",
        telephone: "+92-42-111-777-588",
        email: "info@royalswisscity.com",
      },
    },
    h1: "Connect With Our Team",
    bodyHtml: `
      <main>
        <section>
          <h1>Connect With Our Team</h1>
          <p>Contact the Royal Swiss City Lahore sales &amp; advisory desk for 3.5 Marla and 5 Marla residential plot reservations, payment plans, and Business Sales Associate inquiries. UAN: 042 111 777 588 | Email: info@royalswisscity.com.</p>
        </section>
      </main>`,
  },
];

fs.mkdirSync(prerenderDir, { recursive: true });

for (const route of routes) {
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);
  html = replaceMetaName(html, "description", route.description);
  html = replaceMetaName(html, "keywords", route.keywords);
  html = replaceLinkHref(html, "canonical", route.canonical);
  html = replaceLinkHref(html, "shortlink", route.canonical);

  html = replaceMetaProperty(html, "og:title", route.title);
  html = replaceMetaProperty(html, "og:description", route.description);
  html = replaceMetaProperty(html, "og:url", route.canonical);

  html = replaceMetaName(html, "twitter:title", route.title);
  html = replaceMetaName(html, "twitter:description", route.description);

  if (route.jsonLd) {
    const ldScript = `<script type="application/ld+json" data-route-jsonld="true">\n${JSON.stringify(route.jsonLd, null, 2)}\n  </script>\n</head>`;
    html = html.replace(/<\/head>/i, ldScript);
  }

  html = html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root"><div style="min-height:100vh;background:#0B1E2B;color:#ffffff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:32px 24px;font-family:'Manrope',-apple-system,BlinkMacSystemFont,sans-serif;box-sizing:border-box;"><h1 style="font-size:clamp(26px,4vw,44px);font-weight:300;letter-spacing:0.08em;color:#b2996a;margin:0 0 14px 0;">${escapeHtml(route.h1)}</h1><p style="max-width:640px;font-size:14px;line-height:1.7;color:rgba(255,255,255,0.78);margin:0 0 28px 0;text-align:center;">${escapeHtml(route.description)}</p><nav aria-label="Primary Navigation" style="display:flex;flex-wrap:wrap;justify-content:center;gap:16px;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;"><a href="/" style="color:rgba(255,255,255,0.55);text-decoration:none;">Home</a><a href="/developer" style="color:rgba(255,255,255,0.55);text-decoration:none;">Developer</a><a href="/the-city" style="color:rgba(255,255,255,0.55);text-decoration:none;">The City</a><a href="/location" style="color:rgba(255,255,255,0.55);text-decoration:none;">Location</a><a href="/payment-plan" style="color:rgba(255,255,255,0.55);text-decoration:none;">Payment Plan</a><a href="/faq" style="color:rgba(255,255,255,0.55);text-decoration:none;">FAQs</a><a href="/enquire" style="color:rgba(255,255,255,0.55);text-decoration:none;">Contact Us</a></nav></div></div>`
  );

  fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
  fs.writeFileSync(route.outFile, html, "utf8");
}

console.log(`Prerendered ${routes.length} static route HTML files.`);
