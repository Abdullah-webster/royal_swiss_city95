import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SEOHead } from "@/components/SEOHead";
import { SEO_CONFIG } from "@/config/seo";

const img = {
  logo: "/logo.webp?v=2",
  heroDesktop: "/dev-hero-desktop.webp",
  heroMobile: "/hero-dev-mobile.webp",
  chairman: "/chairman.webp",
  ceo: "/ceo.webp",
  director: "/khawaja-shahzeb-akram.webp",
};

const projectsByCategory = {
  buildings: [
    { name: "Convention Center Islamabad", location: "Islamabad, Pakistan", description: "An EPC contract completed in record 11 months. Seating capacity of 2,000 seats plus 350 VIP seats, covering 18,000 m² with central air-conditioning, security systems, and advanced audio-visual facilities.", image: "/convention-centre-islamabad.webp", category: "buildings" },
    { name: "Bahria Icon Tower", location: "Clifton, Karachi", description: "A 60-storey mixed-use development in Karachi featuring 30 residential floors, 6 commercial floors, 24 office floors, and parking for 1,566 vehicles. Titanium and glass façade with self-power generation and advanced HVAC systems.", image: "/bahria-icon-tower-karachi.webp", category: "buildings" },
    { name: "101 Tower Lahore", location: "Lahore, Pakistan", description: "A premium high-rise building combining residential and commercial spaces with modern architectural design and comprehensive MEP services.", image: "/101-tower-lahore.webp", category: "buildings" },
    { name: "Grand Jamia Mosque", location: "Bahria Town, Lahore", description: "Majestic mosque with capacity of 70,000 persons including open compound. Features 25,000 indoor prayer capacity, four 165-ft minarets, one principal grand dome, and 20 smaller surrounding domes.", image: "/grand-jamia-mosque-bahria-town-lahore.webp", category: "buildings" },
    { name: "Creek Vistas at Creek City", location: "DHA Phase VIII, Karachi", description: "Three apartment blocks with combined covered area of 585,366 sq. ft. Each block comprises one basement and 14 storeys with complete civil works, MEP, fire-fighting systems, and landscaping.", image: "/creek-vista-at-creek-city.webp", category: "buildings" },
  ],
  housing: [
    { name: "Bahria Heights", location: "Islamabad, Pakistan", description: "Large-scale housing development featuring comprehensive infrastructure including roads, water supply systems, sewerage networks, and storm-water drainage.", image: "/bahria-heights.webp", category: "housing" },
    { name: "Cabinet Division Employees Cooperative Housing Society", location: "Islamabad, Pakistan", description: "Complete infrastructure development covering 4,500 kanals with 2,937 residential plots, 49.9 km of roads, comprehensive utilities, and sewerage treatment facility.", image: "/Cabinet Division Employees Cooperative Housing Society.webp", category: "housing" },
    { name: "Lake City - Bella Vista Phase-I", location: "Lahore, Pakistan", description: "Infrastructure development across 9,000 kanals with residential and commercial areas, comprehensive earthworks, internal roads, walkways, and complete utility infrastructure.", image: "/Lake City - Infrastructure Development Works of Bella Vista (Phase-I).webp", category: "housing" },
    { name: "Tariq Gardens Housing Scheme", location: "Lahore, Pakistan", description: "Modern housing development with complete infrastructure including roads, utilities, drainage systems, and landscaping for residential community.", image: "/Tariq Gardens Housing Scheme.webp", category: "housing" },
    { name: "Flower Valley - Commoners Sky Garden", location: "Islamabad, Pakistan", description: "Premium housing development featuring comprehensive landscape design and modern amenities integrated with natural surroundings.", image: "/Flower Valley (Commoners Sky Garden), Islamabad.webp", category: "housing" },
  ],
  infrastructure: [
    { name: "M1 Islamabad-Peshawar Motorway", location: "Islamabad–Peshawar, Pakistan", description: "Major infrastructure project including 720,000 m³ earthwork, six multispan bridges, five multispan flyovers, and 30,000 tons of asphalt works.", image: "/m1-islamabad-peshawar-motorway-wide.webp", category: "infrastructure" },
    { name: "Lahore-Sheikhupura-Faisalabad Dual Carriageway", location: "Khurrianwala–Faisalabad, Pakistan", description: "120 km dual carriageway project featuring earthwork, base and sub-base construction, concrete structures, and asphalt concrete construction.", image: "/lahore sheikhupura faisalabad dual carriageway.webp", category: "infrastructure" },
    { name: "Lahore Ring Road - Package 3", location: "Lahore, Pakistan", description: "Major infrastructure upgrade including extensive earthwork, structural excavation, embankment formation, and complete electrification works.", image: "/lahore-ring-road-package-3-wide.webp", category: "infrastructure" },
    { name: "Kohat Tunnel and Access Roads", location: "Kohat, Pakistan", description: "Strategic infrastructure project featuring tunnel construction and comprehensive access road network development.", image: "/kohat tunnel and access roads.webp", category: "infrastructure" },
  ],
  aviation: [
    { name: "Multan International Airport", location: "Multan, Pakistan", description: "Complete MEP services including external and internal electrification systems, fire-alarm and fire-fighting systems, HVAC system, scanning and security systems, elevators and escalators, 2,000 kVA standby generator system, and passenger boarding and docking systems.", image: "/multan-international-airport-card.webp", category: "aviation" },
  ],
  industrial: [
    { name: "Fatima Fertilizer Complex", location: "Sadiqabad, Pakistan", description: "Major industrial EPC project executing heavy civil foundations, chemical processing structures, sub-stations, and high-capacity industrial utility infrastructure.", image: "/infrastructure.webp", category: "industrial" },
    { name: "Balloki 1223 MW Combined Cycle Power Plant", location: "Balloki, Punjab", description: "Turnkey EPC civil works and balance of plant for one of Pakistan's largest high-efficiency RLNG-based combined cycle gas turbine power generation plants.", image: "/green-energy.webp", category: "industrial" },
    { name: "Pak-Arab Refinery (PARCO) Pumping Stations", location: "Pakistan", description: "Industrial civil, electrical and mechanical installations across national strategic petrochemical pipeline networks.", image: "/convention-centre-islamabad.webp", category: "industrial" },
  ],
};

const sectors = [
  { name: "INFRASTRUCTURE", image: "/bahria-heights.webp", category: "infrastructure" },
  { name: "BUILDINGS", image: "/grand-jamia-mosque-bahria-town-lahore.webp", category: "buildings" },
  { name: "INDUSTRIAL", image: "/infrastructure.webp", category: "industrial" },
  { name: "AVIATION", image: "/multan-international-airport-card.webp", category: "aviation" },
  { name: "POWER & ENERGY", image: "/green-energy.webp", category: "industrial" },
  { name: "OIL & GAS", image: "/convention-centre-islamabad.webp", category: "industrial" },
  { name: "ENVIRONMENTAL & WATER", image: "/kohat tunnel and access roads.webp", category: "infrastructure" },
];

export default function Developer() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [isMobileView, setIsMobileView] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobileView(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let f = 0;
    const fn = () => {
      cancelAnimationFrame(f);
      f = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        setScrolled(window.scrollY > 28);
      });
    };
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => {
      cancelAnimationFrame(f);
      window.removeEventListener("scroll", fn);
    };
  }, []);

  useEffect(() => {
    const o = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );
    document.querySelectorAll(".reveal-section, .reveal-item").forEach((n) => o.observe(n));
    return () => o.disconnect();
  }, []);

  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const heroProgress = Math.min(scrollY / Math.max(vh, 800), 1);

  return (
    <main className="walkthrough-page developer-page" style={{ "--hero-progress": heroProgress } as React.CSSProperties}>
      <SEOHead
        title={SEO_CONFIG.pages.developer.title}
        description={SEO_CONFIG.pages.developer.description}
        keywords={SEO_CONFIG.pages.developer.keywords}
        canonical="https://royalswisscity.com/developer"
        ogImage="https://royalswisscity.com/city-aerial.webp"
        structuredData={SEO_CONFIG.schema.developer}
      />

      <Breadcrumb />
      <SiteHeader scrolled={scrolled} />

      {/* Hero Banner */}
      <section id="home" className="walk-hero reveal-section">
        <img
          src={isMobileView ? img.heroMobile : img.heroDesktop}
          alt="HABIB RAFIQ CONSTRUCTION PVT LTD"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
          loading="eager"
        />
      </section>

      {/* 1. Leadership Section */}
      <section className="legacy-quotes-section reveal-section" style={{ background: "#FAF8F5", padding: "48px 20px 40px" }}>
        <div style={{ maxWidth: "1380px", margin: "0 auto" }}>

          {/* Section Header */}
          <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 32px" }}>
            <span style={{ fontSize: "10.5px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#b2996a", fontWeight: 700, display: "block", marginBottom: "6px" }}>
              GOVERNANCE & STEWARDSHIP
            </span>
            <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(24px, 3.2vw, 38px)", color: "#1a3a52", fontWeight: 600, margin: "0 0 8px 0", lineHeight: 1.2 }}>
              Generations of Vision, Engineering & Trust
            </h1>
            <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.5, margin: 0, textAlign: "center" }}>
              Over six decades of civil infrastructure leadership guiding Pakistan's premier national urban developments.
            </p>
          </div>

          {/* Desktop Version: Three Proportional, Balanced Cards */}
          {!isMobileView && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", alignItems: "stretch" }}>

              {/* Chairman Card */}
              <article id="chairman-message" style={{ background: "#ffffff", borderRadius: "14px", border: "1px solid #dcd5ca", boxShadow: "0 4px 16px rgba(0,0,0,0.04)", overflow: "hidden", display: "flex", height: "100%", minHeight: "360px" }}>
                <div style={{ width: "37%", minWidth: "37%", background: "#111", position: "relative", borderRight: "1px solid #eee8df" }}>
                  <img
                    src={img.chairman}
                    alt="Shahid Rafiq - Chairman HABIB RAFIQ CONSTRUCTION PVT LTD"
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }}
                    loading="eager"
                  />
                </div>
                <div style={{ flex: 1, padding: "22px 18px", display: "flex", flexDirection: "column", justifyContent: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "9.5px", letterSpacing: "1.6px", color: "#b2996a", fontWeight: 700, textTransform: "uppercase", display: "block", marginBottom: "4px" }}>
                      CHAIRMAN
                    </span>
                    <h3 className="developer-leader-name" style={{ fontFamily: "var(--serif)", fontSize: "16px", fontWeight: 600, color: "#1a3a52", margin: "0 0 10px 0", letterSpacing: "0.3px" }}>
                      SHAHID RAFIQ
                    </h3>
                    <blockquote style={{ margin: "0 0 10px 0", paddingLeft: "10px", borderLeft: "2.5px solid #b2996a", fontFamily: "var(--serif)", fontSize: "13px", fontStyle: "italic", color: "#1a3a52", lineHeight: 1.45 }}>
                      "Building on this legacy, we now bring national-scale engineering expertise to modern riverfront housing."
                    </blockquote>
                    <p style={{ fontSize: "11px", lineHeight: "1.55", color: "#555", margin: 0, textAlign: "left" }}>
                      Shahid Rafiq is Chairman of HABIB RAFIQ CONSTRUCTION PVT LTD and lead developer behind Royal Swiss City Lahore. With over four decades leading Pakistan's most prominent civil infrastructure developments, his governance ensures landmark execution and long-term asset value.
                    </p>
                  </div>
                </div>
              </article>

              {/* CEO Card */}
              <article id="ceo-message" style={{ background: "#ffffff", borderRadius: "14px", border: "1px solid #dcd5ca", boxShadow: "0 4px 16px rgba(0,0,0,0.04)", overflow: "hidden", display: "flex", height: "100%", minHeight: "360px" }}>
                <div style={{ width: "37%", minWidth: "37%", background: "#111", position: "relative", borderRight: "1px solid #eee8df" }}>
                  <img
                    src={img.ceo}
                    alt="Sohaib Shahid Rafiq - CEO HABIB RAFIQ CONSTRUCTION PVT LTD"
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }}
                    loading="eager"
                  />
                </div>
                <div style={{ flex: 1, padding: "22px 18px", display: "flex", flexDirection: "column", justifyContent: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "9.5px", letterSpacing: "1.6px", color: "#b2996a", fontWeight: 700, textTransform: "uppercase", display: "block", marginBottom: "4px" }}>
                      CEO — ROYAL SWISS CITY PVT LTD
                    </span>
                    <h3 className="developer-leader-name" style={{ fontFamily: "var(--serif)", fontSize: "16px", fontWeight: 600, color: "#1a3a52", margin: "0 0 10px 0", letterSpacing: "0.3px" }}>
                      SOHAIB SHAHID RAFIQ
                    </h3>
                    <blockquote style={{ margin: "0 0 10px 0", paddingLeft: "10px", borderLeft: "2.5px solid #b2996a", fontFamily: "var(--serif)", fontSize: "13px", fontStyle: "italic", color: "#1a3a52", lineHeight: 1.45 }}>
                      "We are creating smart, sustainable communities where future generations can live, thrive, and prosper."
                    </blockquote>
                    <p style={{ fontSize: "11px", lineHeight: "1.55", color: "#555", margin: 0, textAlign: "left" }}>
                      Sohaib Shahid Rafiq serves as Chief Executive Officer of Royal Swiss City Pvt Ltd. Spearheading the master planning and execution of Royal Swiss City Lahore, he drives solar integration, riverfront connectivity, and state-of-the-art urban engineering.
                    </p>
                  </div>
                </div>
              </article>

              {/* Director Card (Royal Swiss City) */}
              <article id="director-message" style={{ background: "#ffffff", borderRadius: "14px", border: "1px solid #dcd5ca", boxShadow: "0 4px 16px rgba(0,0,0,0.04)", overflow: "hidden", display: "flex", height: "100%", minHeight: "360px" }}>
                <div style={{ width: "37%", minWidth: "37%", background: "#111", position: "relative", borderRight: "1px solid #eee8df" }}>
                  <img
                    src={img.director}
                    alt="Khawaja Shahzeb Akram - Director of Royal Swiss City"
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }}
                    loading="eager"
                  />
                </div>
                <div style={{ flex: 1, padding: "22px 18px", display: "flex", flexDirection: "column", justifyContent: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "9.5px", letterSpacing: "1.6px", color: "#b2996a", fontWeight: 700, textTransform: "uppercase", display: "block", marginBottom: "4px" }}>
                      DIRECTOR — ROYAL SWISS CITY PVT LTD
                    </span>
                    <h3 className="developer-leader-name" style={{ fontFamily: "var(--serif)", fontSize: "16px", fontWeight: 600, color: "#1a3a52", margin: "0 0 10px 0", letterSpacing: "0.3px" }}>
                      KHAWAJA SHAHZEB AKRAM
                    </h3>
                    <blockquote style={{ margin: "0 0 10px 0", paddingLeft: "10px", borderLeft: "2.5px solid #b2996a", fontFamily: "var(--serif)", fontSize: "13px", fontStyle: "italic", color: "#1a3a52", lineHeight: 1.45 }}>
                      "Delivering a thoughtfully planned sanctuary built on trust, transparency, and enduring value."
                    </blockquote>
                    <p style={{ fontSize: "11px", lineHeight: "1.55", color: "#555", margin: 0, textAlign: "left" }}>
                      Khawaja Shahzeb Akram is the Chairman of the Khawaja Group of Companies, a well-established pharmaceutical group with a strong presence in Pakistan and abroad. The group comprises Pharma Health Pakistan (Pvt.) Ltd., Mass Pharma (Pvt.) Ltd., Gallop Water Sciences (Pvt.) Ltd., Derresthetic UK Ltd., and S.J&amp;U Enterprises, a nationwide pharmaceutical distribution network.
                    </p>
                  </div>
                </div>
              </article>

            </div>
          )}

          {/* Mobile Version - Clean 3-Column Grid */}
          {isMobileView && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", margin: "16px 0 0 0" }}>
              {/* Chairman Card Mobile */}
              <div style={{ textAlign: "center", background: "#ffffff", borderRadius: "10px", padding: "8px", border: "1px solid #dcd5ca", boxShadow: "0 2px 6px rgba(0,0,0,0.03)" }}>
                <div style={{ width: "100%", borderRadius: "8px", overflow: "hidden", marginBottom: "6px", height: "120px" }}>
                  <img src={img.chairman} alt="Shahid Rafiq - Chairman HABIB RAFIQ CONSTRUCTION PVT LTD" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} loading="lazy" />
                </div>
                <h3 className="developer-leader-name" style={{ fontSize: "11px", fontWeight: 600, color: "#1a3a52", margin: "0 0 2px 0", fontFamily: "var(--serif)", letterSpacing: "0.04em", textTransform: "uppercase" }}>Shahid Rafiq</h3>
                <p className="developer-leader-role" style={{ fontSize: "8.5px", color: "rgba(178, 153, 106, 0.95)", margin: 0, textTransform: "none", letterSpacing: "0.02em", fontFamily: "var(--sans)", fontWeight: 500, lineHeight: 1.25, textAlign: "center" }}>Chairman, Habib Rafiq Construction Pvt Ltd</p>
              </div>

              {/* CEO Card Mobile */}
              <div style={{ textAlign: "center", background: "#ffffff", borderRadius: "10px", padding: "8px", border: "1px solid #dcd5ca", boxShadow: "0 2px 6px rgba(0,0,0,0.03)" }}>
                <div style={{ width: "100%", borderRadius: "8px", overflow: "hidden", marginBottom: "6px", height: "120px" }}>
                  <img src={img.ceo} alt="Sohaib Shahid Rafiq - CEO HABIB RAFIQ CONSTRUCTION PVT LTD" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} loading="lazy" />
                </div>
                <h3 className="developer-leader-name" style={{ fontSize: "11px", fontWeight: 600, color: "#1a3a52", margin: "0 0 2px 0", fontFamily: "var(--serif)", letterSpacing: "0.04em", textTransform: "uppercase" }}>Sohaib Shahid Rafiq</h3>
                <p className="developer-leader-role" style={{ fontSize: "8.5px", color: "rgba(178, 153, 106, 0.95)", margin: 0, textTransform: "none", letterSpacing: "0.02em", fontFamily: "var(--sans)", fontWeight: 500, lineHeight: 1.25, textAlign: "center" }}>CEO, Royal Swiss City Pvt Ltd</p>
              </div>

              {/* Director Card Mobile (Royal Swiss City) */}
              <div style={{ textAlign: "center", background: "#ffffff", borderRadius: "10px", padding: "8px", border: "1px solid #dcd5ca", boxShadow: "0 2px 6px rgba(0,0,0,0.03)" }}>
                <div style={{ width: "100%", borderRadius: "8px", overflow: "hidden", marginBottom: "6px", height: "120px" }}>
                  <img src={img.director} alt="Khawaja Shahzeb Akram - Director of Royal Swiss City" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} loading="lazy" />
                </div>
                <h3 className="developer-leader-name" style={{ fontSize: "11px", fontWeight: 600, color: "#1a3a52", margin: "0 0 2px 0", fontFamily: "var(--serif)", letterSpacing: "0.04em", textTransform: "uppercase" }}>Khawaja Shahzeb Akram</h3>
                <p className="developer-leader-role" style={{ fontSize: "8.5px", color: "rgba(178, 153, 106, 0.95)", margin: 0, textTransform: "none", letterSpacing: "0.02em", fontFamily: "var(--sans)", fontWeight: 500, lineHeight: 1.25, textAlign: "center" }}>Director, Royal Swiss City Pvt Ltd</p>
                <p className="developer-leader-bio" style={{ fontSize: "8px", color: "#555", margin: "3px 0 0 0", textTransform: "none", letterSpacing: "0.01em", fontFamily: "var(--sans)", fontWeight: 400, lineHeight: 1.25, textAlign: "center" }}>Chairman of Khawaja Group of Companies</p>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* 2. Historical Timeline Section */}
      <section className="reveal-section" style={{ background: "#ffffff", padding: "40px 20px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

          <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 24px" }}>
            <span style={{ fontSize: "10.5px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#b2996a", fontWeight: 700, display: "block", marginBottom: "6px" }}>
              HISTORICAL TIMELINE (1962 – PRESENT)
            </span>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(24px, 3.2vw, 38px)", color: "#1a3a52", fontWeight: 600, margin: "0 0 8px 0", lineHeight: 1.2 }}>
              Six Decades of National Engineering Milestones
            </h2>
            <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.5, margin: 0, textAlign: "center" }}>
              Chronicle of landmark achievements in motorways, international airports, commercial high-rises, and smart cities.
            </p>
          </div>

          <div style={{ borderRadius: "14px", overflow: "hidden", border: "1px solid #dcd5ca", boxShadow: "0 4px 18px rgba(0,0,0,0.06)", background: "#2C3F5E" }}>
            <img
              src={isMobileView ? "/six_impact_mobile.webp" : "/six_impact.webp"}
              alt="HABIB RAFIQ CONSTRUCTION PVT LTD - Six Decades of National Impact Historical Timeline"
              style={{ width: "100%", height: "auto", display: "block" }}
              loading="lazy"
            />
          </div>

        </div>
      </section>

      {/* 3. Portfolio Section: Landmarks That Shaped Pakistan */}
      <section className="sectors-expertise-section reveal-section" style={{ padding: "44px 20px 48px", background: "#FAF8F5" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

          <div style={{ textAlign: "center", maxWidth: "800px", margin: isMobileView ? "0 auto 20px" : "0 auto 30px" }}>
            <span style={{ fontSize: "10.5px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#b2996a", fontWeight: 700, display: "block", marginBottom: "6px" }}>
              KEY INFRASTRUCTURE PORTFOLIO
            </span>
            <h2 className="developer-section-title" style={{ fontFamily: "var(--serif)", fontSize: "clamp(24px, 3.2vw, 38px)", color: "#1a3a52", fontWeight: 600, margin: "0 0 8px 0", lineHeight: 1.2 }}>
              Landmarks That Shaped Pakistan
            </h2>
            <p className="developer-section-sub" style={{ fontSize: "14px", color: "#666", lineHeight: 1.5, margin: 0, textAlign: "center" }}>
              Our multidisciplinary expertise enables us to deliver complex projects of national significance with engineering precision, durability, and sustainability.
            </p>
            <span style={{ display: "inline-block", marginTop: "10px", fontSize: isMobileView ? "10.5px" : "11px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#b2996a" }}>
              {isMobileView ? "Tap any category below to view projects" : "Select any category below to view projects"}
            </span>
          </div>

          {/* Desktop Portfolio Grid (7 Sectors) */}
          {!isMobileView && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "12px" }}>
              {sectors.map((sector) => (
                <div
                  key={sector.name}
                  onClick={() => setActiveModal(sector.category)}
                  style={{
                    position: "relative",
                    height: "190px",
                    borderRadius: "10px",
                    overflow: "hidden",
                    cursor: "pointer",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
                    border: "1px solid #dcd5ca",
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <img src={sector.image} alt={`${sector.name} - HABIB RAFIQ CONSTRUCTION PVT LTD`} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(11,30,43,0.9) 0%, rgba(11,30,43,0.18) 60%)" }} />
                  <div style={{ position: "absolute", top: "10px", right: "10px", width: "24px", height: "24px", borderRadius: "50%", background: "rgba(11,30,43,0.55)", border: "1px solid rgba(178,153,106,0.5)", display: "flex", alignItems: "center", justifyContent: "center", color: "#b2996a" }}>
                    <ArrowUpRight size={12} />
                  </div>
                  <div style={{ position: "absolute", bottom: "12px", left: "10px", right: "10px", textAlign: "center", color: "#ffffff" }}>
                    <span style={{ fontSize: "10.5px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", display: "block", color: "#b2996a" }}>
                      {sector.name}
                    </span>
                    <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.82)", letterSpacing: "0.06em", display: "block", marginTop: "3px" }}>
                      Click to view projects
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Mobile Portfolio Grid (2 Columns) */}
          {isMobileView && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              {sectors.map((sector) => (
                <div
                  key={sector.name}
                  onClick={() => setActiveModal(sector.category)}
                  style={{
                    position: "relative",
                    height: "130px",
                    borderRadius: "8px",
                    overflow: "hidden",
                    cursor: "pointer",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                    border: "1px solid #dcd5ca",
                  }}
                >
                  <img src={sector.image} alt={`${sector.name} - HABIB RAFIQ CONSTRUCTION PVT LTD`} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(11,30,43,0.9) 0%, rgba(11,30,43,0.22) 60%)" }} />
                  <div style={{ position: "absolute", top: "8px", right: "8px", width: "22px", height: "22px", borderRadius: "50%", background: "rgba(11,30,43,0.55)", border: "1px solid rgba(178,153,106,0.5)", display: "flex", alignItems: "center", justifyContent: "center", color: "#b2996a" }}>
                    <ArrowUpRight size={11} />
                  </div>
                  <div style={{ position: "absolute", bottom: "9px", left: "8px", right: "8px", textAlign: "center", color: "#ffffff" }}>
                    <span style={{ fontSize: "9.5px", fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase", display: "block", color: "#b2996a" }}>
                      {sector.name}
                    </span>
                    <span style={{ fontSize: "8.5px", color: "#ffffff", letterSpacing: "0.05em", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "3px", marginTop: "4px", padding: "2px 8px", borderRadius: "999px", background: "rgba(11,30,43,0.75)", border: "1px solid rgba(178,153,106,0.55)" }}>
                      Tap to view
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* 4. Milestone Showcase: Royal Swiss Multan */}
      <section className="reveal-section" style={{ padding: isMobileView ? "36px 20px" : "56px 40px", background: "#ffffff", backgroundImage: isMobileView ? "url('/royal_swiss_multan_mobile.webp')" : "url('/royal_swiss_multan.webp')", backgroundSize: "cover", backgroundPosition: isMobileView ? "center 95%" : "center", backgroundRepeat: "no-repeat", position: "relative", minHeight: isMobileView ? "460px" : "480px", display: "flex", alignItems: "center" }}>
        <div style={{ position: "absolute", inset: 0, background: isMobileView ? "rgba(255, 255, 255, 0.62)" : "linear-gradient(to right, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.5) 55%, rgba(255,255,255,0) 100%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1, width: "100%" }}>
          <div
            className="multan-content-card"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              maxWidth: isMobileView ? "100%" : "540px",
            }}
          >
            <span style={{ fontSize: "10.5px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#b2996a", fontWeight: 700, display: "block" }}>
              A MILESTONE IN OUR JOURNEY
            </span>
            <h2 style={{ fontSize: isMobileView ? "24px" : "clamp(30px, 3.5vw, 48px)", fontWeight: 400, letterSpacing: "0.04em", lineHeight: 1.15, margin: 0, fontFamily: "var(--serif)", color: "#1a3a52" }}>
              ROYAL SWISS MULTAN
            </h2>
            <p
              className="multan-description-text"
              style={{
                fontSize: isMobileView ? "13.5px" : "15px",
                lineHeight: 1.65,
                color: "#1a3a52",
                fontWeight: isMobileView ? 500 : 400,
                margin: 0,
                textShadow: isMobileView
                  ? "0 0 16px rgba(178, 153, 106, 0.65), 0 0 32px rgba(178, 153, 106, 0.35), 0 1px 2px rgba(255, 255, 255, 0.9)"
                  : "0 0 12px rgba(178, 153, 106, 0.25)",
              }}
            >
              Royal Swiss Housing Multan represents an important chapter in our evolution — combining decades of engineering expertise with the creation of a thoughtfully planned residential community.
            </p>
            <div>
              <a
                href="https://royalswisshousing.com/home"
                target="_blank"
                rel="noopener noreferrer"
                className="multan-explore-btn"
              >
                <span>EXPLORE EXPERTISE</span>
                <ArrowUpRight size={14} className="multan-btn-arrow" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Standardized Global Footer */}
      <SiteFooter />

      {/* Project Details Modal */}
      {activeModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(4, 15, 26, 0.75)",
            zIndex: 10000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            backdropFilter: "blur(6px)",
          }}
          onClick={() => setActiveModal(null)}
        >
          <div
            style={{
              background: "#ffffff",
              borderRadius: "14px",
              maxWidth: isMobileView ? "100%" : "840px",
              width: "100%",
              maxHeight: "85vh",
              overflow: "auto",
              padding: isMobileView ? "18px 14px" : "32px 30px",
              position: "relative",
              boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
              border: "1px solid #dcd5ca",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModal(null)}
              style={{
                position: "absolute",
                top: "14px",
                right: "14px",
                background: "none",
                border: "none",
                fontSize: "20px",
                color: "#666",
                cursor: "pointer",
              }}
              aria-label="Close"
            >
              ✕
            </button>

            <h2 className="developer-modal-title" style={{ fontFamily: "var(--serif)", fontSize: isMobileView ? "18px" : "28px", fontWeight: 600, margin: isMobileView ? "0 0 12px 0" : "0 0 16px 0", paddingRight: "28px", color: "#1a3a52", textTransform: "capitalize" }}>
              {activeModal} Projects Portfolio
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: isMobileView ? "12px" : "16px" }}>
              {(projectsByCategory[activeModal as keyof typeof projectsByCategory] || []).map((project) => (
                <div key={project.name} style={{ display: "flex", flexDirection: isMobileView ? "column" : "row", gap: isMobileView ? "10px" : "16px", border: "1px solid #eee8df", borderRadius: "10px", padding: isMobileView ? "10px" : "14px", background: "#FAF8F5" }}>
                  <img src={project.image} alt={project.name} style={{ width: isMobileView ? "100%" : "180px", height: isMobileView ? "130px" : "120px", objectFit: "cover", borderRadius: "6px" }} loading="lazy" />
                  <div style={{ flex: 1 }}>
                    <h3 className="developer-modal-card-title" style={{ margin: "0 0 4px 0", fontSize: isMobileView ? "14px" : "16px", color: "#1a3a52", fontWeight: 700 }}>{project.name}</h3>
                    <span style={{ fontSize: isMobileView ? "10px" : "11px", color: "#b2996a", fontWeight: 600, display: "block", marginBottom: isMobileView ? "4px" : "8px" }}>{project.location}</span>
                    <p className="developer-modal-card-desc" style={{ margin: 0, fontSize: isMobileView ? "11.5px" : "12px", color: "#555", lineHeight: 1.5, textAlign: "left" }}>{project.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </main>
  );
}
