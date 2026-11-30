import { useState, useEffect } from "react";
import {
  MapPin,
  Navigation,
  Compass,
  ChevronDown
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { SEO_CONFIG } from "@/config/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function Location() {
  const [accessExpanded, setAccessExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();

    let f = 0;
    const fn = () => {
      cancelAnimationFrame(f);
      f = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 28);
      });
    };
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    window.addEventListener("resize", checkMobile);
    return () => {
      cancelAnimationFrame(f);
      window.removeEventListener("scroll", fn);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const commuteDestinations = [
    { landmark: "Lahore Ring Road (SL-3 Interchange)", distance: "3.5 km", time: "5 Mins", corridor: "Direct Signal-Free Interchange" },
    { landmark: "Sharaqpur Sharif Interchange", distance: "6.0 km", time: "8 Mins", corridor: "Riverfront Main Boulevard" },
    { landmark: "M-2 Motorway (Ravi / Babu Sabu)", distance: "8.0 km", time: "10 Mins", corridor: "National Motorway Link" },
    { landmark: "Thokar Niaz Baig / Canal Bank", distance: "14.0 km", time: "15 Mins", corridor: "Canal Bank Arterial Corridor" },
    { landmark: "Gulberg / Main Boulevard", distance: "21.0 km", time: "22 Mins", corridor: "Ring Road Express Route" },
    { landmark: "Allama Iqbal Airport (LHE)", distance: "28.0 km", time: "25 Mins", corridor: "Non-Stop Ring Road Loop" },
    { landmark: "DHA Lahore (Phase 5 / 6)", distance: "30.0 km", time: "28 Mins", corridor: "Direct Expressway Speedway" },
  ];

  const accessDetails = [
    { title: "Lahore Ring Road (SL-3)", desc: "Immediate interchange connectivity providing rapid transit across DHA Lahore, Lake City, and North Lahore arteries." },
    { title: "M-2 Motorway Gateway", desc: "Non-stop signal-free access via the Ravi / Babu Sabu interchange, connecting residents directly to Islamabad." },
    { title: "Airport Express Transit", desc: "Fast non-stop commute via the Ring Road Northern loop directly to international flight terminals without city traffic." },
  ];

  return (
    <main className="walkthrough-page location-page compact-layout">
      {/* Standard SEO */}
      <SEOHead
        title={SEO_CONFIG.pages.location.title}
        description={SEO_CONFIG.pages.location.description}
        keywords={SEO_CONFIG.pages.location.keywords}
        canonical={SEO_CONFIG.pages.location.canonical}
        ogImage="https://royalswisscity.com/images/og-share.jpg"
        twitterImage="https://royalswisscity.com/images/og-share.jpg"
        structuredData={SEO_CONFIG.schema.location}
        language="en"
      />

      <Breadcrumb />
      <SiteHeader scrolled={scrolled} />

      {/* Ultra-Compact Hero Header */}
      <section className="location-ultra-hero">
        <div className="location-ultra-hero-inner">
          <div className="location-ultra-kicker">
            <Compass size={12} color="#b2996a" />
            <span>STRATEGIC PRIME LOCATION • RAVI RIVERFRONT</span>
          </div>
          <h1 className="location-ultra-title">Location & Connectivity</h1>
          <p className="location-ultra-sub">
            Prime riverfront setting engineered by <strong>HABIB RAFIQ CONSTRUCTION PVT LTD</strong>. Signal-free transit to Ring Road (5 mins), M-2 Motorway (10 mins), and Airport (25 mins).
          </p>
        </div>
      </section>

      {/* Compact Main Container */}
      <div className="location-compact-container">

        {/* Section 1: The Interactive Map Card */}
        <section id="map-view" className="location-map-card">
          <div className="location-map-card-header">
            <div className="location-map-title-group">
              <span className="location-map-heading">Ravi Riverfront Strategic Access & Master Plan</span>
            </div>
          </div>

          {/* Map Frame */}
          <div className="location-map-viewport">
            <div className="masterplan-wrapper">
              <img
                src={isMobile ? "/Map_thecity-mobile.webp" : "/Map_thecity.webp"}
                alt="Royal Swiss City Master Plan & Access Routes Animation"
                className="masterplan-img"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Section 2: Commute Distances Table */}
        <section id="transit-schedule" className="location-commute-section">
          <div className="location-table-header-box">
            <span className="location-table-kicker">PRIME ARTERIAL CONNECTIVITY</span>
            <h2 className="location-table-title">Strategic Riverfront Positioning — Travel Times & Distances</h2>
            <p className="location-table-sub">
              Direct signal-free interchange access connecting Royal Swiss City to Lahore's key commercial nodes, motorways, and airport terminals.
            </p>
          </div>

          <div className="location-desktop-table-wrapper">
            <table className="location-luxury-table">
              <thead>
                <tr>
                  <th style={{ width: "42%" }}>Key Landmark / Destination</th>
                  <th style={{ width: "20%" }}>Distance</th>
                  <th style={{ width: "18%" }}>Est. Drive Time</th>
                  <th className="th-corridor" style={{ width: "20%" }}>Access Corridor</th>
                </tr>
              </thead>
              <tbody>
                {commuteDestinations.map((c, i) => (
                  <tr key={c.landmark} className={i % 2 === 0 ? "row-even" : "row-odd"}>
                    <td className="dest-name-cell">
                      <MapPin size={13} color="#b2996a" style={{ flexShrink: 0 }} />
                      <div className="dest-name-stack">
                        <span className="dest-name">{c.landmark}</span>
                        <span className="dest-corridor-mobile">{c.corridor}</span>
                      </div>
                    </td>
                    <td className="dest-dist">{c.distance}</td>
                    <td>
                      <span className="dest-time-badge">{c.time}</span>
                    </td>
                    <td className="dest-route td-corridor">{c.corridor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 3: Highway Access Corridors Accordion */}
        <section className="location-accordions-row">
          <div className="location-accordion-box">
            <button
              type="button"
              onClick={() => setAccessExpanded(!accessExpanded)}
              className="location-accordion-header"
              aria-expanded={accessExpanded}
            >
              <div className="header-left">
                <Navigation size={14} color="#b2996a" />
                <span className="header-title">Signal-Free Highway Corridors</span>
              </div>
              <ChevronDown
                size={16}
                color="#b2996a"
                style={{
                  transform: accessExpanded ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              />
            </button>
            {accessExpanded && (
              <div className="location-accordion-body">
                <ul className="access-mini-list">
                  {accessDetails.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.desc}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

      </div>

      <SiteFooter />
    </main>
  );
}
