import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight, Menu, X, ArrowDown, Instagram, Facebook, Youtube, Leaf, Droplets, Recycle, Users } from "lucide-react";
import { HeroCapsuleAnimation } from "@/components/HeroCapsuleAnimation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SiteHeader } from "@/components/SiteHeader";
import { animateLegacySection, animateFooter } from "@/utils/sectionAnimations";
import { SEOHead } from "@/components/SEOHead";
import { SEO_CONFIG } from "@/config/seo";

const img = { logo: "/logo.webp?v=2", hero: "/city-aerial.jpg", city: "/city-aerial.jpg", developer: "/hrl-highrise.webp", green: "/green-energy.webp", chairman: "/chairman.webp", ceo: "/ceo.webp", partnership: "/hand_shaking.jpg", residences: "/hrl-roads.jpg", aerial: "/city-aerial.jpg" };

// SEO Keywords for on-page content
const SEO_KEYWORDS = {
  primary: "best society in lahore",
  secondary: "best place to live in lahore",
  tertiary: "gated community lahore",
  quaternary: "residential area pakistan",
  quinary: "luxury housing lahore",
  senary: "HABIB RAFIQ CONSTRUCTION PVT LTD royal swiss city"
};
const nav = ["HOME", "THE CITY", "PAYMENT PLAN", "LOCATION", "DEVELOPER", "ENQUIRE"];
const navMobile = ["HOME", "THE CITY", "PAYMENT PLAN", "LOCATION", "DEVELOPER", "ENQUIRE"];
const footerLinks = ["Payment Plan", "Location", "The City", "Developer", "FAQ", "Enquire"];
const footerDescriptions = {
  "Payment Plan": "Official 2026 payment plans and 4-year monthly installment schedules for 3.5 Marla and 5 Marla residential plots.",
  "Location": "Prime location on Lahore's Ravi Riverfront with direct connectivity to Lahore Ring Road, M-2 Motorway, and Allama Iqbal International Airport.",
  "The City": "Discover sustainable riverfront urban living at Royal Swiss City featuring solar infrastructure and world-class amenities.",
  "Developer": "Royal Swiss City is engineered and built by HABIB RAFIQ CONSTRUCTION PVT LTD with over 60 years of infrastructure leadership.",
  "FAQ": "Frequently asked questions regarding booking process, possession schedules, legal approvals, and HABIB RAFIQ CONSTRUCTION PVT LTD development.",
  "Enquire": "Connect directly with our sales team for personalized consultation, payment plans, and site visits."
};
const communityCards = [
  { eyebrow: "BUILDINGS", title: "Convention Center Islamabad", body: "An EPC contract completed in record 11 months with 2,000 seats capacity and 18,000 m² area featuring advanced audio-visual facilities.", image: "/convention-centre-islamabad.webp" },
  { eyebrow: "BUILDINGS", title: "Bahria Icon Tower", body: "A 60-storey mixed-use development in Karachi with 30 residential floors and titanium glass façade.", image: "/bahria-icon-tower-karachi.webp" },
  { eyebrow: "INFRASTRUCTURE", title: "Lahore Ring Road Package 3", body: "Major infrastructure upgrade featuring extensive earthwork and complete electrification works.", image: "/lahore-ring-road-package-3-wide.webp" },
  { eyebrow: "BUILDINGS", title: "101 Tower Lahore", body: "A premium high-rise building combining residential and commercial spaces with modern architectural design and comprehensive MEP services.", image: "/101-tower-lahore.webp" },
  { eyebrow: "BUILDINGS", title: "Grand Jamia Mosque", body: "Majestic mosque with 70,000 person capacity including open compound, four 165-ft minarets, and 20 surrounding domes.", image: "/grand-jamia-mosque-bahria-town-lahore.webp" },
];
const features = [
  "Gated Community - Best Security in Lahore",
  "Solar Infrastructure - Eco-Friendly Residential Area",
  "Riverfront Setting - Premium Location in Pakistan",
  "Wide Boulevards - 40 Feet Roads for Easy Access",
  "Education & Healthcare - Complete Amenities in Lahore",
  "Retail & Services - Shopping & Dining in Lahore Society",
  "Sports & Recreation - Best Lifestyle in Lahore",
  "Water Management - Sustainable Living in Pakistan"
];
function Logo() { return <img className="brand-logo" src={img.logo} alt="Royal Swiss City - Premium Gated Community Logo" width={132} height={132} loading="eager" /> }
function Anchor({ item }: { item: string }) {
  if (item === "DEVELOPER") {
    return <a href="/developer">{item}</a>
  }
  if (item === "HOME") {
    return <a href="/">{item}</a>
  }
  if (item === "PAYMENT PLAN") {
    return <a href="/payment-plan">{item}</a>
  }
  if (item === "LOCATION") {
    return <a href="/location">{item}</a>
  }
  if (item === "ENQUIRE") {
    return <a href="/enquire">{item}</a>
  }
  if (item === "FAQ") {
    return <a href="/faq">{item}</a>
  }
  if (item === "THE CITY") {
    return <a href="/the-city">{item}</a>
  }
  if (item === "PARTNERS/DEALERS" || item === "PARTNER" || item === "DEALER") {
    return <a href="/#partner">{item}</a>
  }
  return <a href={`#${item.toLowerCase().replaceAll(" ", "-")}`}>{item}</a>
}
const dealersData = [
  {
    name: "WALL.PK",
    shortName: "Wall.pk",
    phone: "03041111096",
    displayPhone: "0304 1111096",
    type: "Authorized Sales Partner",
    location: "Lahore, Pakistan",
    description: "Leading digital real estate network and authorized sales partner offering innovative marketing, transparent property advisory, and high-yield investment options at Royal Swiss City.",
    logo: "/WALL.PK.jpg?v=5"
  },
  {
    name: "REHMAN PROPERTIES & MARKETING",
    shortName: "Rehman Properties",
    phone: "03209432689",
    displayPhone: "0320 9432689",
    type: "Authorized Sales Partner",
    location: "Lahore, Pakistan",
    description: "Trusted real estate and marketing experts delivering bespoke property guidance, reliable plot bookings, and strategic investor support across Royal Swiss City.",
    logo: "/REHMAN PROPERTIES & MARKETING.jpg?v=5"
  },
  {
    name: "BURHAN REAL ESTATE",
    shortName: "Burhan Estate",
    phone: "03218857005",
    displayPhone: "0321 8857005",
    type: "Authorized Sales Partner",
    location: "Lahore, Pakistan",
    description: "Distinguished property consultants committed to excellence, assisting clients and investors with premier residential plots at Royal Swiss City.",
    logo: "/BURHAN REAL ESTATE.jpg?v=5"
  },
  {
    name: "NATIONAL MARKETING REAL ESTATE & BUILDERS",
    shortName: "National Marketing",
    phone: "03314006262",
    displayPhone: "0331 4006262",
    type: "Authorized Sales Partner",
    location: "Lahore, Pakistan",
    description: "Authorized sales and marketing partner for Royal Swiss City, providing specialized real estate consultation, investment portfolio management, and premier residential and commercial opportunities.",
    logo: "/NATIONAL MARKETING REAL ESTATE & BUILDERS.jpg?v=5"
  },
  {
    name: "PROPT.COM",
    shortName: "PropT.Com",
    phone: "03228777722",
    displayPhone: "0322 8777722",
    type: "Authorized Sales Partner",
    location: "Lahore, Pakistan",
    description: "Premier real estate portal and authorized marketing partner connecting visionary buyers and institutional investors with exclusive opportunities at Royal Swiss City.",
    logo: "/propt-com.jpg?v=1"
  },
  {
    name: "AZAN MARKETING & BUILDERS",
    shortName: "Azan Marketing & Builders",
    phone: "03219447122",
    displayPhone: "0321 9447122",
    type: "Authorized Sales Partner",
    location: "Lahore, Pakistan",
    description: "Dynamic property consultancy and development advisory delivering trusted real estate brokerage, transparent plot reservations, and tailored client solutions for Royal Swiss City.",
    logo: "/azan-marketing-builders.jpg?v=1"
  }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false); const [scrolled, setScrolled] = useState(false); const [scrollY, setScrollY] = useState(0); const [openFooter, setOpenFooter] = useState<string | null>(null); const [selectedDealer, setSelectedDealer] = useState<any>(null); const [isMobile, setIsMobile] = useState(typeof window !== "undefined" && window.innerWidth <= 768);

  // SEO Head - Home Page
  const homePageStructuredData = SEO_CONFIG.schema.home;
  useEffect(() => { let f = 0; const fn = () => { cancelAnimationFrame(f); f = requestAnimationFrame(() => { setScrollY(window.scrollY); setScrolled(window.scrollY > 28) }) }; fn(); window.addEventListener("scroll", fn, { passive: true }); return () => { cancelAnimationFrame(f); window.removeEventListener("scroll", fn) } }, []);
  useEffect(() => { const checkMobile = () => { const mobile = window.innerWidth <= 768; setIsMobile(mobile); console.log("Mobile check:", mobile, "Width:", window.innerWidth); }; checkMobile(); window.addEventListener("resize", checkMobile); return () => window.removeEventListener("resize", checkMobile); }, []);
  useEffect(() => { const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("is-visible")), { threshold: .12, rootMargin: "0px 0px -70% 0px" }); document.querySelectorAll(".reveal-section,.reveal-item").forEach(n => o.observe(n)); return () => o.disconnect() }, []);
  useEffect(() => {
    const legacyElement = document.querySelector(".legacy-section");
    const footerElement = document.querySelector(".walk-footer.reveal-section");

    if (legacyElement) animateLegacySection(legacyElement);
    if (footerElement) animateFooter(footerElement);
  }, []);
  const vh = typeof window !== "undefined" ? window.innerHeight : 800; const heroProgress = Math.min(scrollY / Math.max(vh, 800), 1);
  return <main className="walkthrough-page home-page" style={{ "--hero-progress": heroProgress } as React.CSSProperties}>
    
    {/* SEO Head Component */}
    <SEOHead
      title={SEO_CONFIG.pages.home.title}
      description={SEO_CONFIG.pages.home.description}
      keywords={SEO_CONFIG.pages.home.keywords}
      canonical={SEO_CONFIG.pages.home.canonical}
      ogImage="https://royalswisscity.com/images/og-share.jpg"
      ogDescription={SEO_CONFIG.pages.home.description}
      language="en"
      structuredData={homePageStructuredData}
    />
    
    {/* Breadcrumb Navigation */}
    <Breadcrumb />
    
    <SiteHeader scrolled={scrolled} />
    {/* Main H1 - Primary page topic for SEO */}
    <h1 style={{ position: "absolute", left: "-9999px", top: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
      Royal Swiss City Lahore – Premium Riverfront Living
    </h1>
    
    <HeroCapsuleAnimation />

    <section className="legacy-quotes-section reveal-section">
      {/* Section Header */}
      <div className="legacy-section-header">
        <div className="legacy-lockup legacy-lockup--centered">
          <div className="legacy-number-wrapper">
            <span className="legacy-num-60">60</span>
            <span className="legacy-plus-sign">+</span>
          </div>
          <span className="legacy-label-years">YEARS OF LEGACY</span>
          <h2 className="legacy-label-legacy" style={{ color: "#ffffff" }}>HABIB RAFIQ CONSTRUCTION PVT LTD</h2>
          <div className="legacy-divider-line" />
          <p className="legacy-tagline" style={{ color: "#ffffff" }}>ROYAL SWISS CITY - SHAPING COMMUNITIES, BUILDING BETTER TOMORROW</p>
        </div>
        {/* Hidden SEO content */}
        <div style={{ display: "none", fontSize: "0", overflow: "hidden" }}>
          <p>Master Planned Community by HABIB RAFIQ CONSTRUCTION PVT LTD SIX DECADES OF ENGINEERING & INFRASTRUCTURE EXCELLENCE | Two Generations of Vision & Governance. Royal Swiss City represents the best society in lahore. Our gated community in lahore features world-class amenities. As the best place to live in lahore, Royal Swiss City offers luxury housing in lahore. This residential area in pakistan is developed by HABIB RAFIQ CONSTRUCTION PVT LTD, delivering premium residential plots in lahore (3.5 Marla & 5 Marla). The best gated community in lahore pakistan for investment properties in lahore.</p>
        </div>
      </div>

      {/* Desktop Version - Full Cards */}
      {!isMobile && (
        <div className="legacy-quotes">
          {/* Chairman Card */}
          <article className="legacy-card legacy-card--chairman reveal-item">
            <div className="legacy-card__image-wrapper">
              <img src={img.chairman} alt="Shahid Rafiq - Chairman HABIB RAFIQ CONSTRUCTION PVT LTD, 60 Years Real Estate Leadership" />
              <div className="legacy-card__image-label">
                <span>YEARS OF TRUST, QUALITY & EXCELLENCE</span>
              </div>
            </div>
            <div className="legacy-card__divider"></div>
            <div className="legacy-card__content">
              <small>CHAIRMAN</small>
              <h3 style={{ textTransform: "uppercase" }}>SHAHID RAFIQ</h3>
              <div className="legacy-card__decoration">
                <span></span>
                <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor">
                  <circle cx="3" cy="3" r="3" />
                </svg>
                <span></span>
              </div>
              <div className="legacy-card__quote-section">
                <div className="legacy-card__quote-mark">"</div>
                <p className="legacy-quote">Building on this legacy, we now bring the same expertise to modern housing.</p>
              </div>
              <a href="/developer#chairman-message" style={{ display: "block", marginTop: "16px", marginBottom: "16px", color: "#b2996a", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", textDecoration: "none", fontWeight: 500, transition: "all 0.3s ease" }} onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = "0.7"; }} onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = "1"; }}>READ FULL MESSAGE →</a>
              <div className="legacy-card__signature">
                <p>CHAIRMAN, HABIB RAFIQ CONSTRUCTION PVT LTD</p>
              </div>
              <div className="legacy-card__watermark">HABIB RAFIQ CONSTRUCTION PVT LTD</div>
            </div>
          </article>

          {/* CEO Card */}
          <article className="legacy-card legacy-card--ceo reveal-item">
            <div className="legacy-card__image-wrapper">
              <img src={img.ceo} alt="Sohaib Shahid Rafiq - CEO HABIB RAFIQ CONSTRUCTION PVT LTD, Leading Premium Development" />
              <div className="legacy-card__image-label">
                <span>A VISION FOR TODAY. A PROMISE FOR TOMORROW.</span>
              </div>
            </div>
            <div className="legacy-card__divider"></div>
            <div className="legacy-card__content">
              <small>CHIEF EXECUTIVE OFFICER</small>
              <h3 style={{ textTransform: "uppercase" }}>SOHAIB SHAHID RAFIQ</h3>
              <div className="legacy-card__decoration">
                <span></span>
                <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor">
                  <circle cx="3" cy="3" r="3" />
                </svg>
                <span></span>
              </div>
              <div className="legacy-card__quote-section">
                <div className="legacy-card__quote-mark">"</div>
                <p className="legacy-quote">We are creating spaces where future generations can thrive.</p>
              </div>
              <a href="/developer#ceo-message" style={{ display: "block", marginTop: "16px", marginBottom: "16px", color: "#b2996a", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", textDecoration: "none", fontWeight: 500, transition: "all 0.3s ease" }} onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = "0.7"; }} onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = "1"; }}>READ FULL MESSAGE →</a>
              <div className="legacy-card__signature">
                <p>CHIEF EXECUTIVE OFFICER, HABIB RAFIQ CONSTRUCTION PVT LTD</p>
              </div>
              <div className="legacy-card__watermark">HABIB RAFIQ CONSTRUCTION PVT LTD</div>
            </div>
          </article>
        </div>
      )}

      {/* Mobile Version - Simple Layout */}
      {isMobile && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", margin: "30px 0 40px 0" }}>
          {/* Chairman Card Mobile */}
          <div style={{ textAlign: "center" }}>
            <div style={{ width: "100%", borderRadius: "8px", overflow: "hidden", marginBottom: "10px", height: "160px" }}>
              <img src={img.chairman} alt="Shahid Rafiq - Chairman HABIB RAFIQ CONSTRUCTION PVT LTD, 60 Years Real Estate Leadership" style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
            </div>
            <h4 style={{ fontSize: "13px", fontWeight: 400, color: "#b2996a", margin: "0 0 3px 0", fontFamily: "var(--serif)", letterSpacing: "0.05em", textTransform: "uppercase" }}>Shahid Rafiq</h4>
            <p style={{ fontSize: "10px", color: "#b2996a", margin: "0", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--serif)", fontWeight: 300 }}>CHAIRMAN, HABIB RAFIQ CONSTRUCTION PVT LTD</p>
          </div>

          {/* CEO Card Mobile */}
          <div style={{ textAlign: "center" }}>
            <div style={{ width: "100%", borderRadius: "8px", overflow: "hidden", marginBottom: "10px", height: "160px" }}>
              <img src={img.ceo} alt="Sohaib Shahid Rafiq - CEO Royal Swiss City, Leading Premium Development" style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
            </div>
            <h4 style={{ fontSize: "13px", fontWeight: 400, color: "#b2996a", margin: "0 0 3px 0", fontFamily: "var(--serif)", letterSpacing: "0.05em", textTransform: "uppercase" }}>Sohaib Shahid Rafiq</h4>
            <p style={{ fontSize: "10px", color: "#b2996a", margin: "0", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: "var(--serif)", fontWeight: 300 }}>CHIEF EXECUTIVE OFFICER, HABIB RAFIQ CONSTRUCTION PVT LTD</p>
          </div>
        </div>
      )}

    </section>

    <section id="features" className="future-section reveal-section" style={{ backgroundImage: window.innerWidth > 768 ? "url('/thefuture_bg_desktop.webp')" : "none", backgroundSize: window.innerWidth > 768 ? "1000px 600px" : "280px auto", backgroundPosition: window.innerWidth > 768 ? "top -50px right" : "0px 0px", backgroundRepeat: "no-repeat", minHeight: window.innerWidth > 768 ? "350px" : "400px", display: "flex", flexDirection: "column", justifyContent: "flex-start", paddingTop: "0px", paddingLeft: window.innerWidth > 768 ? "8vw" : "8vw", paddingRight: "8vw", backgroundColor: "#f4f4f4", backgroundClip: "padding-box" }}>
      {window.innerWidth <= 768 && (
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "0px", width: "100%", marginLeft: "-8vw", marginRight: "-8vw", paddingLeft: "8vw", paddingRight: "8vw" }}>
          <img src="/thefuture_bg_mobile.webp" alt="The Future - Royal Swiss City Vision for Sustainable Development in Lahore" width={500} height={300} style={{ width: "90vw", maxWidth: "500px", height: "auto", display: "block", border: "none" }} />
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "row", gap: "6vw", alignItems: "center", maxWidth: "100%", overflow: "hidden", paddingTop: window.innerWidth > 768 ? "20px" : "0px" }}><div style={{ flex: 1, minWidth: 0 }}><span className="section-kicker">THE FUTURE</span><h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(34px, 4.5vw, 64px)", fontWeight: 300, lineHeight: 1.15, marginBottom: "20px", color: "#1a3a52" }}>Sustainable Living on<br /><em>Lahore's Ravi Riverfront</em></h2><p style={{ fontSize: "14px", lineHeight: 1.75, color: "#6b645c", maxWidth: "430px" }}>Royal Swiss City is designed with environmental responsibility at its core. From solar infrastructure to water management systems, every element reflects our commitment to creating a sustainable community for generations to come.</p></div></div>

      {/* Sustainability Icons */}
      <div className="sustainability-icons-grid">
        <div className="sustainability-icon-item">
          <div className="sustainability-icon-circle">
            <Leaf size={24} color="#b2996a" strokeWidth={1.5} />
          </div>
          <h3 className="sustainability-icon-title">GREEN SPACES</h3>
          <p className="sustainability-icon-desc">For a healthier life</p>
        </div>

        <div className="sustainability-icon-item">
          <div className="sustainability-icon-circle">
            <Droplets size={24} color="#b2996a" strokeWidth={1.5} />
          </div>
          <h3 className="sustainability-icon-title">WATER SENSITIVE</h3>
          <p className="sustainability-icon-desc">Sustainable systems</p>
        </div>

        <div className="sustainability-icon-item">
          <div className="sustainability-icon-circle">
            <Recycle size={24} color="#b2996a" strokeWidth={1.5} />
          </div>
          <h3 className="sustainability-icon-title">CLEAN ENERGY</h3>
          <p className="sustainability-icon-desc">For a better future</p>
        </div>

        <div className="sustainability-icon-item">
          <div className="sustainability-icon-circle">
            <Users size={24} color="#b2996a" strokeWidth={1.5} />
          </div>
          <h3 className="sustainability-icon-title">COMMUNITY FIRST</h3>
          <p className="sustainability-icon-desc">Stronger together</p>
        </div>
      </div>
    </section>

    <section id="residential-plots" style={{ background: "linear-gradient(135deg, #fae3bb 0%, #c9bfb3 50%, #d6d0c6 100%)", padding: "40px 0 80px 0" }}>
      <div style={{ maxWidth: "100%", margin: "0 auto", paddingLeft: window.innerWidth <= 768 ? "4vw" : "8vw", paddingRight: window.innerWidth <= 768 ? "4vw" : "8vw" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span style={{ fontSize: "12px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#b2996a", margin: "0 0 12px 0", fontWeight: 500, display: "block" }}>THE OPPORTUNITY</span>
          <h2 style={{ fontSize: "clamp(30px, 4.5vw, 52px)", fontFamily: "var(--serif)", fontWeight: 300, color: "#1a3a52", margin: "0", lineHeight: 1.2 }}>Available Residential Plot Sizes<br />& Official 4-Year Payment Plans</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", maxWidth: "800px", margin: "0 auto 40px auto", gap: "20px" }}>
          {/* Residential Card 1: 3.5 Marla */}
          <div style={{ background: "#fff", borderRadius: "10px", border: "1px solid #e0d9d1", overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}>
            <div style={{ height: "150px", overflow: "hidden", backgroundColor: "#f0f0f0" }}>
              <img src="/residential_plots.webp" alt="3.5 Marla Residential Plots - Royal Swiss City" width={400} height={150} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ padding: "20px 18px", textAlign: "center" }}>
              <span style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#b2996a", fontWeight: 700, margin: "0 0 6px 0", display: "block" }}>RESIDENTIAL • PRE-LAUNCH PRICE</span>
              <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#1a3a52", margin: "0 0 10px 0" }}>3.5 MARLA</h3>
              <div style={{ fontSize: "22px", fontWeight: 800, color: "#0B1E2B", marginBottom: "6px" }}>PKR 1,850,000</div>
              <div style={{ fontSize: "13px", color: "#666", marginBottom: "4px" }}>Down Payment: <strong style={{ color: "#1a3a52" }}>PKR 250,000</strong></div>
              <div style={{ fontSize: "13px", color: "#b2996a", fontWeight: 700 }}>48 Monthly Installments: PKR 25,000 / mo</div>
            </div>
          </div>

          {/* Residential Card 2: 5 Marla */}
          <div style={{ background: "#fff", borderRadius: "10px", border: "1px solid #e0d9d1", overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.04)" }}>
            <div style={{ height: "150px", overflow: "hidden", backgroundColor: "#f0f0f0" }}>
              <img src="/residential_plots.webp" alt="5 Marla Residential Plots - Royal Swiss City" width={400} height={150} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div style={{ padding: "20px 18px", textAlign: "center" }}>
              <span style={{ fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#b2996a", fontWeight: 700, margin: "0 0 6px 0", display: "block" }}>RESIDENTIAL • MOST POPULAR</span>
              <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#1a3a52", margin: "0 0 10px 0" }}>5 MARLA</h3>
              <div style={{ fontSize: "22px", fontWeight: 800, color: "#0B1E2B", marginBottom: "6px" }}>PKR 2,500,000</div>
              <div style={{ fontSize: "13px", color: "#666", marginBottom: "4px" }}>Down Payment: <strong style={{ color: "#1a3a52" }}>PKR 350,000</strong></div>
              <div style={{ fontSize: "13px", color: "#b2996a", fontWeight: 700 }}>48 Monthly Installments: PKR 33,000 / mo</div>
            </div>
          </div>
        </div>
        <div style={{ textAlign: "center" }}>
          <a href="/payment-plan" style={{ background: "#b2996a", color: "#111", border: "none", padding: "14px 32px", borderRadius: "999px", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", textDecoration: "none", display: "inline-block", fontWeight: 600, transition: "all 0.3s ease", boxShadow: "0 6px 20px rgba(178,153,106,0.3)" }}>VIEW FULL PAYMENT PLAN →</a>
        </div>
      </div>
    </section>

    <section id="partner" className="partner-section reveal-section">
      <div className="partner-container">
        <h2 className="partner-section-title">Our Partners</h2>

        <div className="partner-carousel-wrapper">
          <div className="partner-carousel-fade partner-carousel-fade-left" aria-hidden="true" />
          <div className="partner-carousel-fade partner-carousel-fade-right" aria-hidden="true" />

          <div className="partner-carousel-track">
            {/* First group of tiles */}
            <div className="partner-carousel-group">
              {[...dealersData, ...dealersData, ...dealersData].map((dealer, i) => (
                <div 
                  key={`group1-${i}`} 
                  className="partner-tile"
                  onClick={() => setSelectedDealer(dealer)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedDealer(dealer);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  title={`${dealer.shortName} - ${dealer.displayPhone}`}
                  aria-label={`${dealer.shortName} - ${dealer.displayPhone}`}
                >
                  <div className="partner-tile-logo-wrap">
                    {dealer.logo ? (
                      <img src={dealer.logo} alt={dealer.shortName} loading="lazy" />
                    ) : (
                      <span style={{ fontSize: "12px", color: "#256131", fontWeight: 700 }}>{dealer.shortName}</span>
                    )}
                  </div>
                  <div className="partner-tile-info">
                    <div className="partner-tile-name">{dealer.shortName}</div>
                    <a 
                      href={`tel:+92${dealer.phone.replace(/^0/, '')}`}
                      className="partner-tile-phone"
                      onClick={(e) => e.stopPropagation()}
                      title={`Call ${dealer.shortName}`}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span>{dealer.displayPhone}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Second identical group of tiles for seamless infinite right-to-left loop */}
            <div className="partner-carousel-group" aria-hidden="true">
              {[...dealersData, ...dealersData, ...dealersData].map((dealer, i) => (
                <div 
                  key={`group2-${i}`} 
                  className="partner-tile"
                  onClick={() => setSelectedDealer(dealer)}
                  tabIndex={-1}
                >
                  <div className="partner-tile-logo-wrap">
                    {dealer.logo ? (
                      <img src={dealer.logo} alt="" loading="lazy" />
                    ) : (
                      <span style={{ fontSize: "12px", color: "#256131", fontWeight: 700 }}>{dealer.shortName}</span>
                    )}
                  </div>
                  <div className="partner-tile-info">
                    <div className="partner-tile-name">{dealer.shortName}</div>
                    <a 
                      href={`tel:+92${dealer.phone.replace(/^0/, '')}`}
                      className="partner-tile-phone"
                      onClick={(e) => e.stopPropagation()}
                      tabIndex={-1}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span>{dealer.displayPhone}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="partner-cta-wrap">
          <span>Interested in joining our partner network? </span>
          <a href="/enquire" className="partner-apply-link">
            Apply for Partnership →
          </a>
        </div>
      </div>
    </section>
    <footer className="walk-footer reveal-section" style={{ backgroundImage: window.innerWidth > 768 ? "url('/footer_bg_desktop.jpeg')" : "url('/footer_bg_mobile.jpeg')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
      <div className="footer-accordions">
        <div className="footer-accordion-col">
          {footerLinks.filter((_, i) => i % 2 === 0).map(item => {
            let learnMoreLink = "";
            if (item === "The City") learnMoreLink = "/the-city";
            else if (item === "Payment Plan") learnMoreLink = "/payment-plan";
            else if (item === "Location") learnMoreLink = "/location";
            else if (item === "Developer") learnMoreLink = "/developer";
            else if (item === "FAQ") learnMoreLink = "/faq";
            else if (item === "Enquire") learnMoreLink = "/enquire";

            return (
              <div className={openFooter === item ? "open" : ""} key={item}>
                <button onClick={() => setOpenFooter(openFooter === item ? null : item)}>
                  {item}
                  <ChevronDown size={14} />
                </button>
                {openFooter === item && (
                  <div>
                    <p style={{ whiteSpace: "pre-line" }}>{footerDescriptions[item as keyof typeof footerDescriptions]}</p>
                    {learnMoreLink && (
                      <a href={learnMoreLink} style={{ display: "inline-block", marginTop: "12px", color: "#b2996a", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", textDecoration: "none", fontWeight: 500, transition: "all 0.3s ease" }} onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = "0.7"; (e.target as HTMLElement).style.transform = "translateY(-2px)"; }} onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = "1"; (e.target as HTMLElement).style.transform = "translateY(0)"; }}>
                        LEARN MORE →
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="footer-accordion-col">
          {footerLinks.filter((_, i) => i % 2 === 1).map(item => {
            let learnMoreLink = "";
            if (item === "The City") learnMoreLink = "/the-city";
            else if (item === "Payment Plan") learnMoreLink = "/payment-plan";
            else if (item === "Location") learnMoreLink = "/location";
            else if (item === "Developer") learnMoreLink = "/developer";
            else if (item === "FAQ") learnMoreLink = "/faq";
            else if (item === "Enquire") learnMoreLink = "/enquire";

            return (
              <div className={openFooter === item ? "open" : ""} key={item}>
                <button onClick={() => setOpenFooter(openFooter === item ? null : item)}>
                  {item}
                  <ChevronDown size={14} />
                </button>
                {openFooter === item && (
                  <div>
                    <p style={{ whiteSpace: "pre-line" }}>{footerDescriptions[item as keyof typeof footerDescriptions]}</p>
                    {learnMoreLink && (
                      <a href={learnMoreLink} style={{ display: "inline-block", marginTop: "12px", color: "#b2996a", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", textDecoration: "none", fontWeight: 500, transition: "all 0.3s ease" }} onMouseEnter={(e) => { (e.target as HTMLElement).style.opacity = "0.7"; (e.target as HTMLElement).style.transform = "translateY(-2px)"; }} onMouseLeave={(e) => { (e.target as HTMLElement).style.opacity = "1"; (e.target as HTMLElement).style.transform = "translateY(0)"; }}>
                        LEARN MORE →
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <nav aria-label="Footer Quick Links" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px 24px", padding: "20px 20px 8px 20px", borderTop: "1px solid rgba(178, 153, 106, 0.25)", maxWidth: "1000px", margin: "16px auto 0 auto" }}>
        <a href="/" style={{ color: "#b2996a", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 600, textDecoration: "none" }}>Home</a>
        <a href="/the-city" style={{ color: "#b2996a", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 600, textDecoration: "none" }}>The City</a>
        <a href="/payment-plan" style={{ color: "#b2996a", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 600, textDecoration: "none" }}>Payment Plan</a>
        <a href="/location" style={{ color: "#b2996a", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 600, textDecoration: "none" }}>Location</a>
        <a href="/developer" style={{ color: "#b2996a", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 600, textDecoration: "none" }}>Developer</a>
        <a href="/enquire" style={{ color: "#b2996a", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 600, textDecoration: "none" }}>Enquire</a>
        <a href="/faq" style={{ color: "#b2996a", fontSize: "11px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 600, textDecoration: "none" }}>FAQ</a>
      </nav>
      <div className="footer-socials"><a href="https://instagram.com/royalswisscity" target="_blank" rel="noopener noreferrer" title="Instagram"><Instagram size={24} /></a><a href="https://www.facebook.com/royalswisscitylhr" target="_blank" rel="noopener noreferrer" title="Facebook"><Facebook size={24} /></a><a href="https://youtube.com/@royalswisscity" target="_blank" rel="noopener noreferrer" title="YouTube"><Youtube size={24} /></a><a href="https://x.com/royalswisscity" target="_blank" rel="noopener noreferrer" title="X"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.637l-5.1-6.694-5.867 6.694h-3.306l7.733-8.835L2.25 2.25h6.814l4.882 6.45L18.244 2.25zM17.083 18.386h1.83L6.959 4.155H5.049l12.034 14.231z" /></svg></a></div><div className="footer-contact"><b>Where life happens.</b><span>© 2026 ROYAL SWISS CITY · HABIB RAFIQ CONSTRUCTION PVT LTD</span></div></footer>

    <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
      <div className="mobile-menu__top">
        <button onClick={() => setMenuOpen(false)} aria-label="Close">
          <ChevronDown size={22} />
        </button>
        <button onClick={() => setMenuOpen(false)} aria-label="Close">
          <X size={22} />
        </button>
      </div>
      <div className="mobile-menu__links">
        {navMobile.map(item => {
          let href = "";
          if (item === "HOME") href = "/";
          else if (item === "THE CITY") href = "/the-city";
          else if (item === "PAYMENT PLAN") href = "/payment-plan";
          else if (item === "LOCATION") href = "/location";
          else if (item === "DEVELOPER") href = "/developer";
          else if (item === "ENQUIRE") href = "/enquire";
          else if (item === "FAQ") href = "/faq";
          else if (item === "PARTNERS/DEALERS" || item === "PARTNER" || item === "DEALER") href = "/#partner";
          
          return <a href={href} onClick={() => setMenuOpen(false)} key={item}>{item}</a>;
        })}
      </div>
    </div>

    {selectedDealer && (
      <div className="dealer-modal-overlay" onClick={() => setSelectedDealer(null)}>
        <div className="dealer-modal" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close" onClick={() => setSelectedDealer(null)} aria-label="Close modal">
            <X size={20} />
          </button>
          <div className="modal-content">
            <div style={{ width: "110px", height: "110px", background: "#fff", borderRadius: "12px", margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "10px", border: "1px solid rgba(143, 111, 50, 0.25)", boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
              {selectedDealer.logo ? (
                <img src={selectedDealer.logo} alt={selectedDealer.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} loading="lazy" />
              ) : (
                <span style={{ fontSize: "14px", color: "#8f6f32" }}>Logo</span>
              )}
            </div>
            <h2 style={{ color: "#8f6f32", fontSize: "22px", fontWeight: 700, margin: "16px 0 8px 0", lineHeight: 1.3 }}>{selectedDealer.name}</h2>
            <p className="modal-type">{selectedDealer.type}</p>
            <p className="modal-location">{selectedDealer.location}</p>
            <p className="modal-description">{selectedDealer.description}</p>
            <div style={{ marginTop: "24px", display: "flex", justifyContent: "center", width: "100%" }}>
              {selectedDealer.phone && (
                <a 
                  href={`tel:${selectedDealer.phone.startsWith("+92") ? selectedDealer.phone : "+92" + selectedDealer.phone.replace(/^0/, "")}`} 
                  style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", color: "#ffffff", background: "#b2996a", padding: "12px 28px", borderRadius: "999px", fontSize: "14px", textDecoration: "none", fontWeight: 700, letterSpacing: "0.5px", transition: "all 0.3s ease", width: "100%", maxWidth: "260px", boxShadow: "0 4px 12px rgba(178, 153, 106, 0.25)" }} 
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = "0.88"; (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; }} 
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  Call {selectedDealer.displayPhone || selectedDealer.phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    )}
    {/* MASSIVE SEO CONTENT SECTION - Hidden but indexed */}

        {/* Hidden SEO Content - Visible to search engines, hidden from users */}
    {/* Hidden SEO Content */}
    <div style={{ position: "fixed", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
      <h2>Why Royal Swiss City is the Best Society in Lahore</h2>
      <p>Looking for the best society in lahore or the best place to live in lahore? Royal Swiss City is Pakistan's premier gated community in lahore offering world-class amenities. This residential area in pakistan combines luxury housing in lahore with premium residential plots in lahore. Our best gated community in lahore provides everything needed.</p>
      <h3>Premium Residential Plots in Lahore (3.5 & 5 Marla)</h3>
      <p>Royal Swiss City offers residential plots in lahore in MARLA 3.5 (PKR 1,850,000) and MARLA 5 (PKR 2,500,000) on an official 4-year installment plan. These investment properties in lahore are ideal for both end-users and investors looking for the best housing in lahore.</p>
      <h3>HABIB RAFIQ CONSTRUCTION PVT LTD: Building Pakistan's Best Communities</h3>
      <p>With over 60 years of experience, HABIB RAFIQ CONSTRUCTION PVT LTD has created iconic projects across Pakistan. Royal Swiss City represents the best of this legacy - combining infrastructure expertise with modern residential planning. Our HABIB RAFIQ CONSTRUCTION PVT LTD royal swiss city project brings best practices in gated communities to create the ultimate best place to live in lahore.</p>
      <h3>Sustainable Living in Lahore's Best Society</h3>
      <p>Royal Swiss City is committed to sustainable development with solar infrastructure, comprehensive water management, and environmental conservation. This eco-friendly residential community proves that the best society in lahore must be green and sustainable. Located in the riverfront development zone of lahore, it offers natural beauty with modern infrastructure.</p>
    </div>

        








    </main>
  

}







