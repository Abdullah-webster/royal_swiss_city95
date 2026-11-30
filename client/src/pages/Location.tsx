import { useState, useEffect } from "react";
import {
  MapPin,
  Navigation,
  Compass,
  ShieldCheck,
  Calendar,
  ChevronDown,
  HelpCircle,
  Phone,
  MessageSquare,
  CheckCircle2
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { SEO_CONFIG } from "@/config/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function Location() {
  const [mapView, setMapView] = useState<"masterplan" | "google">("masterplan");
  const [accessExpanded, setAccessExpanded] = useState(false);
  const [faqExpanded, setFaqExpanded] = useState(false);
  const [siteTourModalOpen, setSiteTourModalOpen] = useState(false);
  const [tourSuccess, setTourSuccess] = useState(false);
  const [tourForm, setTourForm] = useState({ name: "", phone: "", date: "" });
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

  const locationFaqs = [
    { q: "Where exactly is Royal Swiss City located?", a: "Situated on the prime Ravi Riverfront corridor in Lahore, accessible within 5–7 minutes from Lahore Ring Road SL-3." },
    { q: "Can I book a guided site visit?", a: "Yes. HABIB RAFIQ CONSTRUCTION PVT LTD offers guided site tours with executive pickup from major Ring Road interchanges." },
    { q: "What are the internal road widths?", a: "The master plan features a monumental 120-foot main boulevard and a minimum 40-foot width for all interior residential streets." },
  ];

  const handleTourSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTourSuccess(true);
  };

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

            <div className="location-map-actions-group">
              <div className="location-map-toggle" role="group" aria-label="Map Toggle">
                <button
                  type="button"
                  onClick={() => setMapView("masterplan")}
                  className={`location-toggle-btn ${mapView === "masterplan" ? "active" : ""}`}
                >
                  Master Plan
                </button>
                <button
                  type="button"
                  onClick={() => setMapView("google")}
                  className={`location-toggle-btn ${mapView === "google" ? "active" : ""}`}
                >
                  Google Map
                </button>
              </div>
            </div>
          </div>

          {/* Map Frame */}
          <div className="location-map-viewport">
            {mapView === "masterplan" ? (
              <div className="masterplan-wrapper">
                <img
                  src={isMobile ? "/Map_thecity-mobile.gif" : "/Map_thecity.gif"}
                  alt="Royal Swiss City Master Plan & Access Routes Animation"
                  className="masterplan-img"
                  loading="lazy"
                />
              </div>
            ) : (
              <iframe
                title="Royal Swiss City Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108846.5414272109!2d74.20456184999999!3d31.5796791!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39191d09e37706d9%3A0x63351d382c7320c2!2sRavi%20Riverfront%2C%20Lahore%2C%20Punjab!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                className="google-map-iframe"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
        </section>

        {/* Section 2: Commute Distances Table & Road Specs Ribbon */}
        <section id="transit-schedule" className="location-commute-section">
          {/* Revised Heading: Strategic Riverfront Positioning */}
          <div className="location-table-header-box">
            <span className="location-table-kicker">PRIME ARTERIAL CONNECTIVITY</span>
            <h2 className="location-table-title">Strategic Riverfront Positioning — Travel Times & Distances</h2>
            <p className="location-table-sub">
              Direct signal-free interchange access connecting Royal Swiss City to Lahore's key commercial nodes, motorways, and airport terminals.
            </p>
          </div>

          {/* Consolidated Commute Table (Desktop & Mobile) */}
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

            {/* Integrated Infrastructure Specs Ribbon */}
            <div className="location-specs-ribbon desktop">
              <div className="spec-item">
                <span className="spec-label">Main Boulevard:</span>
                <span className="spec-val">120 Feet Paved</span>
              </div>
              <div className="spec-sep" />
              <div className="spec-item">
                <span className="spec-label">Internal Streets:</span>
                <span className="spec-val">40 Feet Minimum</span>
              </div>
              <div className="spec-sep" />
              <div className="spec-item">
                <span className="spec-label">Electrification:</span>
                <span className="spec-val gold">100% Underground Solar</span>
              </div>
              <div className="spec-sep" />
              <div className="spec-item">
                <span className="spec-label">Setting:</span>
                <span className="spec-val">Ravi Riverfront Green Belt</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Dual Compact Collapsed Accordions */}
        <section className="location-accordions-row">
          {/* Accordion 1: Access Corridor Highlights */}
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

          {/* Accordion 2: Site Visit & Location FAQs */}
          <div className="location-accordion-box">
            <button
              type="button"
              onClick={() => setFaqExpanded(!faqExpanded)}
              className="location-accordion-header"
              aria-expanded={faqExpanded}
            >
              <div className="header-left">
                <HelpCircle size={14} color="#b2996a" />
                <span className="header-title">Location & Site Visit FAQs</span>
              </div>
              <ChevronDown
                size={16}
                color="#b2996a"
                style={{
                  transform: faqExpanded ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              />
            </button>
            {faqExpanded && (
              <div className="location-accordion-body">
                <div className="faq-mini-stack">
                  {locationFaqs.map((faq) => (
                    <div key={faq.q} className="faq-mini-item">
                      <strong className="faq-mini-q">{faq.q}</strong>
                      <p className="faq-mini-a">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Section 4: Corporate Action Bar (Trust & Book Tour) */}
        <section className="location-action-bar">
          <div className="action-bar-left">
            <ShieldCheck size={18} color="#b2996a" />
            <p className="safety-note">
              Engineered and developed strictly by <strong>HABIB RAFIQ CONSTRUCTION PVT LTD</strong>. 60+ years of national infrastructure excellence.
            </p>
          </div>

          <div className="action-bar-right">
            <button
              type="button"
              onClick={() => setSiteTourModalOpen(true)}
              className="action-btn-tour"
            >
              <Calendar size={13} />
              <span>Book Guided Site Tour</span>
            </button>
          </div>
        </section>

      </div>

      {/* Guided Site Tour Booking Modal */}
      {siteTourModalOpen && (
        <div
          className="location-modal-overlay"
          onClick={() => setSiteTourModalOpen(false)}
        >
          <div
            className="location-modal-container"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSiteTourModalOpen(false)}
              className="location-modal-close"
              aria-label="Close"
            >
              ✕
            </button>

            {!tourSuccess ? (
              <form onSubmit={handleTourSubmit}>
                <div className="modal-header">
                  <div className="modal-icon-badge">
                    <Calendar size={20} />
                  </div>
                  <h3 className="modal-title">Schedule Guided Site Tour</h3>
                  <p className="modal-subtitle">
                    Select your preferred visit date. Transport pickup can be arranged from Ring Road interchanges.
                  </p>
                </div>

                <div className="modal-form-fields">
                  <div className="modal-field">
                    <label className="modal-label">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Salman Malik"
                      value={tourForm.name}
                      onChange={(e) => setTourForm({ ...tourForm, name: e.target.value })}
                      className="modal-input"
                    />
                  </div>

                  <div className="modal-field">
                    <label className="modal-label">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+92 300 1234567"
                      value={tourForm.phone}
                      onChange={(e) => setTourForm({ ...tourForm, phone: e.target.value })}
                      className="modal-input"
                    />
                  </div>

                  <div className="modal-field">
                    <label className="modal-label">Preferred Date *</label>
                    <input
                      type="date"
                      required
                      value={tourForm.date}
                      onChange={(e) => setTourForm({ ...tourForm, date: e.target.value })}
                      className="modal-input"
                    />
                  </div>

                  <button type="submit" className="modal-submit-btn">
                    Confirm Tour Reservation
                  </button>
                </div>
              </form>
            ) : (
              <div className="modal-success-box">
                <CheckCircle2 size={40} color="#10B981" style={{ margin: "0 auto 12px auto" }} />
                <h4 className="success-title">Tour Scheduled!</h4>
                <p className="success-desc">
                  Thank you, <strong>{tourForm.name}</strong>. An HABIB RAFIQ CONSTRUCTION PVT LTD concierge will contact you on <strong>{tourForm.phone}</strong> to confirm your transport and gate clearance.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSiteTourModalOpen(false);
                    setTourSuccess(false);
                  }}
                  className="modal-close-btn"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Slim Mobile Sticky Bottom Bar (Call, WhatsApp, Book Tour) - <= 768px */}
      <aside className="location-mobile-sticky-bar" aria-label="Quick Contact Bar">
        <a href="tel:+9242111777588" className="sticky-action-btn" aria-label="Call Royal Swiss City">
          <Phone size={15} />
          <span>Call</span>
        </a>
        <a
          href="https://wa.me/923000000000"
          target="_blank"
          rel="noopener noreferrer"
          className="sticky-action-btn whatsapp"
          aria-label="WhatsApp Us"
        >
          <MessageSquare size={15} />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => setSiteTourModalOpen(true)}
          className="sticky-action-btn tour"
          aria-label="Book Site Tour"
        >
          <Calendar size={15} />
          <span>Book Tour</span>
        </button>
      </aside>

      <SiteFooter />
    </main>
  );
}
