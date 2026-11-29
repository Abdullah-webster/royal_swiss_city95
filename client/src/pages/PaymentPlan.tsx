import { useState, useEffect } from "react";
import { 
  FileText, 
  Download, 
  CheckCircle, 
  CreditCard, 
  HelpCircle, 
  ChevronDown, 
  ShieldCheck, 
  ArrowRight,
  Phone,
  Sparkles,
  Calendar,
  Building
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { SEO_CONFIG } from "@/config/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function PaymentPlan() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: "", phone: "", email: "", plotInterest: "3.5 Marla Residential (PKR 1,850,000)" });
  const [scrolled, setScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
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

  const residentialPlots = [
    {
      size: "3.5 Marla",
      category: "Residential",
      badge: "Pre-Launch Price",
      totalPrice: "1,850,000",
      downPayment: "250,000",
      confirmation: "120,000",
      allocation: "277,500",
      monthlyInstallment: "25,000",
      installmentsCount: "48 Monthly Installments",
    },
    {
      size: "5 Marla",
      category: "Residential",
      badge: "Most Popular",
      totalPrice: "2,500,000",
      downPayment: "350,000",
      confirmation: "150,000",
      allocation: "375,000",
      monthlyInstallment: "33,000",
      installmentsCount: "48 Monthly Installments",
    },
  ];

  const termsAndConditions = [
    "10% Discount will be given on full payment.",
    "Corner | Boulevard | Park Facing will be charged at 10% extra.",
    "The above payment plan is cost of land only.",
    "Development charges will be 300,000/- Per Marla.",
    "These are pre-launch prices and are applicable for a limited time only.",
    "The Management reserves the right to revise prices, payment plans, without prior notice.",
  ];

  const bookingSteps = [
    {
      step: "01",
      title: "Booking (Down Payment)",
      desc: "Submit your booking application with initial down payment (PKR 250,000 for 3.5 Marla / PKR 350,000 for 5 Marla).",
    },
    {
      step: "02",
      title: "Confirmation (After 45 Days)",
      desc: "Process confirmation payment within 45 days (PKR 120,000 for 3.5 Marla / PKR 150,000 for 5 Marla).",
    },
    {
      step: "03",
      title: "Allocation & 48 Monthly Installments",
      desc: "Receive your official allocation certificate (PKR 277,500 for 3.5 Marla / PKR 375,000 for 5 Marla) and complete 48 monthly installments (PKR 25,000/mo for 3.5 Marla / PKR 33,000/mo for 5 Marla).",
    },
    {
      step: "04",
      title: "Possession",
      desc: "Complete the 4-year installment journey leading to physical handover and plot possession.",
    },
  ];

  const faqs = [
    {
      q: "What plot sizes and prices are available in Royal Swiss City Lahore?",
      a: "Royal Swiss City Lahore currently offers 3.5 Marla residential plots at PKR 1,850,000 (PKR 250,000 down payment, PKR 25,000/month) and 5 Marla residential plots at PKR 2,500,000 (PKR 350,000 down payment, PKR 33,000/month) on an official 4-year installment plan.",
    },
    {
      q: "What is the duration of the installment schedule?",
      a: "The official payment plan is structured across 4 years with 48 convenient monthly installments following down payment, 45-day confirmation, and allocation.",
    },
    {
      q: "Is there a discount on full payment?",
      a: "Yes, an official 10% discount is granted on 100% full upfront payment.",
    },
    {
      q: "Who is the official developer and builder for Royal Swiss City Lahore?",
      a: "Royal Swiss City Lahore is exclusively developed and engineered by HABIB RAFIQ CONSTRUCTION PVT LTD, bringing over six decades of mega infrastructure excellence.",
    },
    {
      q: "What are the development charges and extra location charges?",
      a: "The payment plan is the cost of land only. Development charges are PKR 300,000/- per Marla. Corner, Boulevard, or Park-facing plots are charged at 10% extra.",
    },
  ];

  const handleDownloadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDownloadSuccess(true);
    setTimeout(() => {
      const link = document.createElement("a");
      link.href = "/1,850,000 (1).pdf";
      link.download = "Royal_Swiss_City_Official_4_Years_Payment_Plan.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 600);
  };

  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const heroProgress = Math.min(scrollY / Math.max(vh, 800), 1);

  return (
    <main className="walkthrough-page payment-plan-page" style={{ "--hero-progress": heroProgress } as React.CSSProperties}>
      {/* Self-referencing Canonical & Standardized Global Technical SEO */}
      <SEOHead
        title={SEO_CONFIG.pages.paymentPlan.title}
        description={SEO_CONFIG.pages.paymentPlan.description}
        keywords={SEO_CONFIG.pages.paymentPlan.keywords}
        canonical={SEO_CONFIG.pages.paymentPlan.canonical}
        ogImage="https://royalswisscity.com/images/og-share.jpg"
        twitterImage="https://royalswisscity.com/images/og-share.jpg"
        structuredData={SEO_CONFIG.schema.paymentPlan}
        language="en"
      />

      <Breadcrumb />
      <SiteHeader scrolled={scrolled} />

      {/* Hero Section */}
      <section
        className="plan-hero"
        style={{
          position: "relative",
          minHeight: "440px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "140px 20px 70px 20px",
          background: "linear-gradient(180deg, #0B1E2B 0%, #152E40 60%, #1a3a52 100%)",
          color: "#ffffff",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url('/desktop_city_aerial.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.18,
            filter: "brightness(0.9)",
          }}
        />

        <div style={{ position: "relative", zIndex: 2, maxWidth: "960px", margin: "0 auto" }}>
          <div
            className="plan-hero-badge"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 16px",
              borderRadius: "999px",
              background: "rgba(178, 153, 106, 0.18)",
              border: "1px solid rgba(178, 153, 106, 0.4)",
              color: "#c4b08a",
              fontSize: "11px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginBottom: "18px",
              fontWeight: 600,
            }}
          >
            <Sparkles size={14} />
            Official 2026 Installment Schedules
          </div>

          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 54px)",
              fontFamily: "var(--serif)",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              margin: "0 0 16px 0",
              color: "#ffffff",
            }}
          >
            Royal Swiss City Lahore Payment Plan & Pricing
          </h1>

          <p
            style={{
              fontSize: "clamp(15px, 2vw, 18px)",
              color: "rgba(255, 255, 255, 0.82)",
              maxWidth: "740px",
              margin: "0 auto 30px auto",
              lineHeight: 1.6,
              fontWeight: 300,
            }}
          >
            Engineered by <strong>HABIB RAFIQ CONSTRUCTION PVT LTD</strong> on Lahore’s Ravi Riverfront. 
            Pre-launch booking prices with an official 4-Year Payment Plan (48 Monthly Installments).
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "14px",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <button
              className="plan-hero-btn"
              onClick={() => setDownloadModalOpen(true)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "14px 30px",
                backgroundColor: "#b2996a",
                color: "#0B1E2B",
                borderRadius: "999px",
                fontSize: "12px",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                fontWeight: 700,
                border: "none",
                cursor: "pointer",
                boxShadow: "0 8px 24px rgba(178, 153, 106, 0.35)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.backgroundColor = "#c4b08a";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.backgroundColor = "#b2996a";
              }}
            >
              <Download size={16} />
              Download Official Payment Plan PDF
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="plan-main-container" style={{ maxWidth: "1280px", margin: "0 auto", padding: "60px 20px" }}>
        
        {/* Section 1: Residential Plots 4-Years Plan */}
        <section id="residential-plan" className="plan-section" style={{ marginBottom: "60px" }}>
          <div className="plan-section-header" style={{ marginBottom: "28px" }}>
            <span
              style={{
                fontSize: "11px",
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                color: "#b2996a",
                fontWeight: 700,
                display: "block",
                marginBottom: "6px",
              }}
            >
              Official 4 Years Payment Plan
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 3.5vw, 36px)",
                fontFamily: "var(--serif)",
                color: "#0B1E2B",
                margin: 0,
                lineHeight: 1.2,
                fontWeight: 600,
              }}
            >
              Residential Plots (3.5 Marla & 5 Marla)
            </h2>
            <p style={{ color: "#666", fontSize: "15px", marginTop: "8px", maxWidth: "800px" }}>
              Pre-launch booking prices on Lahore's Ravi Riverfront engineered by <strong>HABIB RAFIQ CONSTRUCTION PVT LTD</strong> with 48 convenient monthly installments.
            </p>
          </div>

          {/* Desktop Residential Table (Hidden on Mobile) */}
          <div
            className="desktop-plan-table"
            style={{
              overflowX: "auto",
              background: "#ffffff",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.05)",
            }}
          >
            <table
              style={{
                width: "100%",
                minWidth: "820px",
                borderCollapse: "collapse",
                textAlign: "left",
                fontFamily: "var(--sans)",
              }}
            >
              <thead>
                <tr style={{ background: "#0B1E2B", color: "#ffffff" }}>
                  <th style={{ padding: "18px 20px", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 700 }}>Plot Size</th>
                  <th style={{ padding: "18px 20px", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 700 }}>Total Price</th>
                  <th style={{ padding: "18px 20px", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 700 }}>Down Payment</th>
                  <th style={{ padding: "18px 20px", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 700 }}>Confirmation (After 45 Days)</th>
                  <th style={{ padding: "18px 20px", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 700 }}>Allocation</th>
                  <th style={{ padding: "18px 20px", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 700, textAlign: "right" }}>48 Monthly Installment</th>
                </tr>
              </thead>
              <tbody>
                {residentialPlots.map((plot, idx) => (
                  <tr
                    key={plot.size}
                    style={{
                      borderBottom: "1px solid #f0f0f0",
                      backgroundColor: idx % 2 === 0 ? "#ffffff" : "#FAFAFA",
                      transition: "background 0.2s ease",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#F3EFE6"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = idx % 2 === 0 ? "#ffffff" : "#FAFAFA"; }}
                  >
                    <td style={{ padding: "18px 20px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ fontSize: "18px", fontWeight: 700, color: "#0B1E2B" }}>{plot.size}</span>
                        <span
                          style={{
                            fontSize: "10px",
                            padding: "3px 8px",
                            borderRadius: "4px",
                            background: "rgba(178, 153, 106, 0.15)",
                            color: "#8c6e3b",
                            fontWeight: 600,
                          }}
                        >
                          {plot.badge}
                        </span>
                      </div>
                      <span style={{ fontSize: "11px", color: "#888", display: "block", marginTop: "2px" }}>Residential Plot</span>
                    </td>
                    <td style={{ padding: "18px 20px" }}>
                      <span style={{ fontSize: "16px", fontWeight: 700, color: "#1a3a52" }}>
                        PKR {plot.totalPrice}
                      </span>
                    </td>
                    <td style={{ padding: "18px 20px", fontSize: "14px", color: "#333", fontWeight: 600 }}>
                      PKR {plot.downPayment}
                    </td>
                    <td style={{ padding: "18px 20px", fontSize: "14px", color: "#333" }}>
                      PKR {plot.confirmation}
                    </td>
                    <td style={{ padding: "18px 20px", fontSize: "14px", color: "#333" }}>
                      PKR {plot.allocation}
                    </td>
                    <td style={{ padding: "18px 20px", textAlign: "right" }}>
                      <span
                        style={{
                          display: "inline-block",
                          padding: "6px 14px",
                          borderRadius: "6px",
                          background: "#0B1E2B",
                          color: "#c4b08a",
                          fontSize: "13px",
                          fontWeight: 700,
                          letterSpacing: "0.5px",
                        }}
                      >
                        PKR {plot.monthlyInstallment} / mo
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Slim Plan Cards (Shown only on Mobile <= 768px) */}
          <div className="mobile-plan-cards" style={{ display: "none" }}>
            {residentialPlots.map((plot) => (
              <div
                key={plot.size}
                className="mobile-plan-card"
                style={{
                  background: "#ffffff",
                  borderRadius: "14px",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 4px 16px rgba(0, 0, 0, 0.05)",
                  overflow: "hidden",
                }}
              >
                {/* Header */}
                <div
                  style={{
                    background: "linear-gradient(135deg, #0B1E2B 0%, #152E40 100%)",
                    color: "#ffffff",
                    padding: "16px 18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "18px", fontWeight: 700, fontFamily: "var(--serif)", color: "#ffffff" }}>
                        {plot.size}
                      </span>
                      <span
                        style={{
                          fontSize: "9.5px",
                          letterSpacing: "0.5px",
                          textTransform: "uppercase",
                          padding: "2px 7px",
                          borderRadius: "4px",
                          background: "rgba(178, 153, 106, 0.22)",
                          color: "#c4b08a",
                          fontWeight: 600,
                        }}
                      >
                        {plot.badge}
                      </span>
                    </div>
                    <span style={{ fontSize: "11.5px", color: "rgba(255, 255, 255, 0.7)", marginTop: "2px", display: "block" }}>
                      Residential Plot
                    </span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ fontSize: "9px", color: "#c4b08a", textTransform: "uppercase", letterSpacing: "1px", display: "block" }}>
                      Total Price
                    </span>
                    <span style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff" }}>
                      PKR {plot.totalPrice}
                    </span>
                  </div>
                </div>

                {/* Content grid */}
                <div style={{ padding: "16px 18px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 14px", marginBottom: "14px" }}>
                    <div style={{ borderBottom: "1px solid #f2f2f2", paddingBottom: "7px" }}>
                      <span style={{ fontSize: "10.5px", color: "#888", textTransform: "uppercase", letterSpacing: "0.5px", display: "block" }}>
                        Down Payment
                      </span>
                      <span style={{ fontSize: "13.5px", fontWeight: 700, color: "#0B1E2B" }}>
                        PKR {plot.downPayment}
                      </span>
                    </div>
                    <div style={{ borderBottom: "1px solid #f2f2f2", paddingBottom: "7px" }}>
                      <span style={{ fontSize: "10.5px", color: "#888", textTransform: "uppercase", letterSpacing: "0.5px", display: "block" }}>
                        Confirmation (45 Days)
                      </span>
                      <span style={{ fontSize: "13.5px", fontWeight: 700, color: "#0B1E2B" }}>
                        PKR {plot.confirmation}
                      </span>
                    </div>
                    <div style={{ borderBottom: "1px solid #f2f2f2", paddingBottom: "7px" }}>
                      <span style={{ fontSize: "10.5px", color: "#888", textTransform: "uppercase", letterSpacing: "0.5px", display: "block" }}>
                        Allocation
                      </span>
                      <span style={{ fontSize: "13.5px", fontWeight: 700, color: "#0B1E2B" }}>
                        PKR {plot.allocation}
                      </span>
                    </div>
                    <div style={{ borderBottom: "1px solid #f2f2f2", paddingBottom: "7px" }}>
                      <span style={{ fontSize: "10.5px", color: "#888", textTransform: "uppercase", letterSpacing: "0.5px", display: "block" }}>
                        Tenure
                      </span>
                      <span style={{ fontSize: "13.5px", fontWeight: 600, color: "#555" }}>
                        48 Mo (4 Years)
                      </span>
                    </div>
                  </div>

                  {/* Highlighted monthly payment bar */}
                  <div
                    style={{
                      background: "rgba(178, 153, 106, 0.09)",
                      border: "1px solid rgba(178, 153, 106, 0.25)",
                      borderRadius: "8px",
                      padding: "10px 14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "#8c6e3b", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      Monthly Installment
                    </span>
                    <span style={{ fontSize: "14px", fontWeight: 700, color: "#0B1E2B" }}>
                      PKR {plot.monthlyInstallment} <small style={{ fontSize: "10px", fontWeight: 400, color: "#666" }}>/ mo</small>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Amenities & Features Included in Official Payment Plan */}
          <div
            style={{
              marginTop: "24px",
              padding: "20px 24px",
              background: "#ffffff",
              borderRadius: "12px",
              border: "1px solid #e5e7eb",
              boxShadow: "0 4px 16px rgba(0, 0, 0, 0.03)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <Sparkles size={16} color="#b2996a" />
              <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "#0B1E2B" }}>
                Community Amenities (Official Payment Plan Master Plan)
              </span>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px 10px",
              }}
            >
              {[
                "SPORTS COMPLEX",
                "MEDICAL COMPLEX",
                "GATED COMMUNITY",
                "24/7 SAFE AND SECURE",
                "SUSTAINABLE LIVING",
                "INTERNATIONAL SCHOOL",
                "PARK",
                "SAFARI PARK",
                "WATER PARK",
                "FOREST",
              ].map((amenity) => (
                <span
                  key={amenity}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "6px 12px",
                    borderRadius: "6px",
                    background: "rgba(178, 153, 106, 0.08)",
                    border: "1px solid rgba(178, 153, 106, 0.22)",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.5px",
                    color: "#0B1E2B",
                  }}
                >
                  <CheckCircle size={12} color="#b2996a" />
                  {amenity}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Terms & Conditions & Investment Journey */}
        <section className="plan-section plan-section-terms" style={{ marginBottom: "70px" }}>
          <div
            className="plan-grid-2"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
            }}
          >
            {/* Terms & Conditions */}
            <div
              className="plan-card-box"
              style={{
                background: "#ffffff",
                padding: "30px 26px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                boxShadow: "0 4px 16px rgba(0, 0, 0, 0.04)",
              }}
            >
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#0B1E2B",
                  margin: "0 0 16px 0",
                  fontFamily: "var(--serif)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <FileText size={18} color="#b2996a" />
                Terms & Conditions
              </h3>
              <ul style={{ margin: 0, paddingLeft: "18px", color: "#555", fontSize: "14px", lineHeight: 1.8 }}>
                {termsAndConditions.map((term, i) => (
                  <li key={i} style={{ marginBottom: "8px" }}>{term}</li>
                ))}
              </ul>
            </div>

            {/* Investment Journey */}
            <div
              className="plan-card-box"
              style={{
                background: "#ffffff",
                padding: "30px 26px",
                borderRadius: "12px",
                border: "1px solid #e5e7eb",
                boxShadow: "0 4px 16px rgba(0, 0, 0, 0.04)",
              }}
            >
              <h3
                style={{
                  fontSize: "18px",
                  fontWeight: 700,
                  color: "#0B1E2B",
                  margin: "0 0 16px 0",
                  fontFamily: "var(--serif)",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <CheckCircle size={18} color="#b2996a" />
                Your Investment Journey
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[
                  { num: "01", label: "Booking", desc: "Initial down payment to reserve your plot" },
                  { num: "02", label: "Confirmation", desc: "Confirmation payment dues payable after 45 days" },
                  { num: "03", label: "48 Monthly Installments", desc: "48 convenient monthly installments & allocation" },
                  { num: "04", label: "Possession", desc: "Project completion and physical plot possession" },
                ].map((item) => (
                  <div key={item.num} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "28px",
                        height: "28px",
                        borderRadius: "50%",
                        background: "rgba(178, 153, 106, 0.15)",
                        color: "#8c6e3b",
                        fontSize: "11px",
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {item.num}
                    </span>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 700, color: "#0B1E2B" }}>{item.label}</div>
                      <div style={{ fontSize: "12px", color: "#666" }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Booking Process & Guidelines */}
        <section id="booking-process" className="plan-section" style={{ marginBottom: "80px" }}>
          <div className="plan-section-header" style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 48px auto" }}>
            <span
              style={{
                fontSize: "11px",
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                color: "#b2996a",
                fontWeight: 700,
                display: "block",
                marginBottom: "6px",
              }}
            >
              Step-By-Step Guidance
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 3.5vw, 36px)",
                fontFamily: "var(--serif)",
                color: "#0B1E2B",
                margin: "0 0 14px 0",
                fontWeight: 600,
              }}
            >
              Booking Process & Payment Guidelines
            </h2>
            <p style={{ color: "#666", fontSize: "15px", lineHeight: 1.6 }}>
              Investing in Royal Swiss City is transparent and structured under standard corporate governance by HABIB RAFIQ CONSTRUCTION PVT LTD Follow these verified four steps.
            </p>
          </div>

          <div
            className="plan-steps-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "24px",
            }}
          >
            {bookingSteps.map((step) => (
              <div
                key={step.step}
                className="plan-step-item"
                style={{
                  background: "#ffffff",
                  padding: "32px 24px",
                  borderRadius: "12px",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.03)",
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = "#b2996a";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "#e5e7eb";
                }}
              >
                <span
                  className="plan-step-num"
                  style={{
                    fontSize: "36px",
                    fontFamily: "var(--serif)",
                    color: "rgba(178, 153, 106, 0.4)",
                    fontWeight: 700,
                    lineHeight: 1,
                    marginBottom: "16px",
                  }}
                >
                  {step.step}
                </span>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    color: "#0B1E2B",
                    margin: "0 0 10px 0",
                    fontFamily: "var(--serif)",
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ fontSize: "14px", color: "#666", lineHeight: 1.6, margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Legal / Payment Safety Callout */}
          <div
            className="plan-security-notice"
            style={{
              marginTop: "36px",
              padding: "24px 28px",
              background: "#F7F5F0",
              borderRadius: "10px",
              borderLeft: "4px solid #b2996a",
              display: "flex",
              alignItems: "flex-start",
              gap: "16px",
            }}
          >
            <ShieldCheck size={26} color="#b2996a" style={{ flexShrink: 0, marginTop: "2px" }} />
            <div>
              <h4 style={{ margin: "0 0 6px 0", fontSize: "15px", color: "#0B1E2B", fontWeight: 700 }}>
                Important Security & Entity Verification Notice
              </h4>
              <p style={{ margin: 0, fontSize: "13px", color: "#555", lineHeight: 1.6 }}>
                All payments, demand drafts, and pay orders must be issued exclusively to <strong>HABIB RAFIQ CONSTRUCTION PVT LTD</strong>. 
                Do not make cash payments to unaccredited representatives. Ensure you receive an official system-generated receipt containing HABIB RAFIQ CONSTRUCTION PVT LTD corporate seal and verification barcode.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: FAQs */}
        <section id="faq-section" className="plan-section" style={{ marginBottom: "40px" }}>
          <div className="plan-section-header" style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 40px auto" }}>
            <span
              style={{
                fontSize: "11px",
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                color: "#b2996a",
                fontWeight: 700,
                display: "block",
                marginBottom: "6px",
              }}
            >
              Clear Answers
            </span>
            <h2
              style={{
                fontSize: "clamp(26px, 3.5vw, 36px)",
                fontFamily: "var(--serif)",
                color: "#0B1E2B",
                margin: "0 0 12px 0",
                fontWeight: 600,
              }}
            >
              Frequently Asked Questions About Installments
            </h2>
            <p style={{ color: "#666", fontSize: "15px" }}>
              Everything you need to know about payment terms, 48 monthly installments, possession, and allotment procedures.
            </p>
          </div>

          <div className="plan-faq-list" style={{ maxWidth: "880px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "14px" }}>
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={faq.q}
                  style={{
                    background: "#ffffff",
                    borderRadius: "10px",
                    border: "1px solid #e5e7eb",
                    overflow: "hidden",
                    transition: "border-color 0.2s ease",
                  }}
                >
                  <button
                    className="plan-faq-btn"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    style={{
                      width: "100%",
                      padding: "20px 24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "16px",
                      background: "none",
                      border: "none",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <span style={{ fontSize: "16px", fontWeight: 600, color: "#0B1E2B" }}>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      color="#b2996a"
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.3s ease",
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div className="plan-faq-answer" style={{ padding: "0 24px 20px 24px", color: "#555", fontSize: "14px", lineHeight: 1.7 }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <div
          className="plan-cta-banner"
          style={{
            background: "linear-gradient(135deg, #0B1E2B 0%, #152E40 100%)",
            borderRadius: "16px",
            padding: "50px 30px",
            textAlign: "center",
            color: "#ffffff",
            position: "relative",
            overflow: "hidden",
            marginTop: "60px",
          }}
        >
          <div style={{ position: "relative", zIndex: 2, maxWidth: "680px", margin: "0 auto" }}>
            <h3
              style={{
                fontSize: "clamp(24px, 3.5vw, 34px)",
                fontFamily: "var(--serif)",
                fontWeight: 500,
                margin: "0 0 14px 0",
              }}
            >
              Need a Custom Payment Schedule or Site Visit?
            </h3>
            <p style={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "15px", lineHeight: 1.6, margin: "0 0 28px 0" }}>
              Our senior property advisors from HABIB RAFIQ CONSTRUCTION PVT LTD are available 7 days a week to review custom installment solutions, corner plot availability, and corporate bookings.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
              <a
                href="/enquire"
                style={{
                  padding: "12px 28px",
                  background: "#b2996a",
                  color: "#0B1E2B",
                  borderRadius: "999px",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  textDecoration: "none",
                }}
              >
                Book Guided Consultation
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Download PDF Modal */}
      {downloadModalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(0, 0, 0, 0.65)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            backdropFilter: "blur(6px)",
          }}
          onClick={() => setDownloadModalOpen(false)}
        >
          <div
            style={{
              background: "#ffffff",
              borderRadius: "14px",
              maxWidth: "480px",
              width: "100%",
              padding: "36px",
              position: "relative",
              boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setDownloadModalOpen(false)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                background: "none",
                border: "none",
                fontSize: "18px",
                color: "#888",
                cursor: "pointer",
              }}
              aria-label="Close"
            >
              ✕
            </button>

            {!downloadSuccess ? (
              <form onSubmit={handleDownloadSubmit}>
                <div style={{ textAlign: "center", marginBottom: "24px" }}>
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      borderRadius: "50%",
                      background: "rgba(178, 153, 106, 0.15)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 12px auto",
                      color: "#b2996a",
                    }}
                  >
                    <Download size={24} />
                  </div>
                  <h3 style={{ margin: "0 0 6px 0", fontSize: "20px", color: "#0B1E2B", fontFamily: "var(--serif)" }}>
                    Download Official Payment Plan PDF
                  </h3>
                  <p style={{ margin: 0, fontSize: "13px", color: "#666" }}>
                    Please confirm your contact details to download the complete 2026 installment schedule.
                  </p>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#333", marginBottom: "4px" }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tariq Mehmood"
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "10px 14px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        fontSize: "14px",
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#333", marginBottom: "4px" }}>
                      Mobile / Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+92 300 1234567"
                      value={leadForm.phone}
                      onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "10px 14px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        fontSize: "14px",
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#333", marginBottom: "4px" }}>
                      Plot Interest
                    </label>
                    <select
                      value={leadForm.plotInterest}
                      onChange={(e) => setLeadForm({ ...leadForm, plotInterest: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "10px 14px",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                        fontSize: "14px",
                        background: "#fff",
                      }}
                    >
                      <option>3.5 Marla Residential (PKR 1,850,000)</option>
                      <option>5 Marla Residential (PKR 2,500,000)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    style={{
                      marginTop: "10px",
                      padding: "12px",
                      borderRadius: "8px",
                      background: "#b2996a",
                      color: "#0B1E2B",
                      fontWeight: 700,
                      fontSize: "13px",
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Confirm & Download PDF
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <CheckCircle size={48} color="#10B981" style={{ margin: "0 auto 16px auto" }} />
                <h4 style={{ margin: "0 0 8px 0", fontSize: "20px", color: "#0B1E2B" }}>
                  Download Started!
                </h4>
                <p style={{ margin: "0 0 20px 0", fontSize: "14px", color: "#666", lineHeight: 1.6 }}>
                  Thank you, <strong>{leadForm.name}</strong>. Your official Royal Swiss City payment schedule PDF is downloading. An HABIB RAFIQ CONSTRUCTION PVT LTD representative will also share detailed allotment guidelines with you.
                </p>
                <button
                  onClick={() => {
                    setDownloadModalOpen(false);
                    setDownloadSuccess(false);
                  }}
                  style={{
                    padding: "10px 24px",
                    borderRadius: "999px",
                    background: "#0B1E2B",
                    color: "#ffffff",
                    fontSize: "12px",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <SiteFooter />
    </main>
  );
}
