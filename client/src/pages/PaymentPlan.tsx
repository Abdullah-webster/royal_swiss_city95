import { useState, useEffect } from "react";
import {
  FileText,
  Download,
  HelpCircle,
  ChevronDown,
  ShieldCheck,
  ArrowRight,
  Phone,
  MessageSquare,
  Sparkles,
  Send
} from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { SEO_CONFIG } from "@/config/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function PaymentPlan() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [termsExpanded, setTermsExpanded] = useState<boolean>(false);
  const [faqExpanded, setFaqExpanded] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    let f = 0;
    const fn = () => {
      cancelAnimationFrame(f);
      f = requestAnimationFrame(() => {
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
      category: "Residential Plot",
      badge: "Pre-Launch Price",
      totalPrice: "1,850,000",
      downPayment: "250,000",
      confirmation: "120,000",
      allocation: "277,500",
      monthlyInstallment: "25,000",
      tenure: "48 Months (4 Years)",
    },
    {
      size: "5 Marla",
      category: "Residential Plot",
      badge: "Most Popular",
      totalPrice: "2,500,000",
      downPayment: "350,000",
      confirmation: "150,000",
      allocation: "375,000",
      monthlyInstallment: "33,000",
      tenure: "48 Months (4 Years)",
    },
  ];

  const termsAndConditions = [
    "10% Discount will be given on 100% upfront full payment.",
    "Corner | Boulevard | Park Facing plots will be charged at 10% extra.",
    "The above payment plan represents the cost of land only.",
    "Development charges will be PKR 300,000/- Per Marla.",
    "These are pre-launch prices and are applicable for a limited time only.",
    "Management reserves the right to revise prices or payment plans without prior notice.",
    "All pay orders, bank drafts, and cross cheques must be drawn exclusively in favor of HABIB RAFIQ CONSTRUCTION PVT LTD.",
  ];

  const compactSteps = [
    { num: "01", label: "Booking", detail: "Down Payment (PKR 250K / 350K)" },
    { num: "02", label: "Confirmation", detail: "Within 45 Days (PKR 120K / 150K)" },
    { num: "03", label: "Allocation", detail: "Allotment & 48 Monthly Dues" },
    { num: "04", label: "Possession", detail: "Physical Handover on Ravi Riverfront" },
  ];

  const faqs = [
    {
      q: "What plot sizes and prices are available?",
      a: "3.5 Marla residential plots are priced at PKR 1,850,000 (PKR 250,000 down payment, PKR 25,000/month) and 5 Marla at PKR 2,500,000 (PKR 350,000 down payment, PKR 33,000/month) on an official 4-year installment plan.",
    },
    {
      q: "What is the installment tenure?",
      a: "The payment schedule spans 4 years with 48 equal monthly installments following down payment, 45-day confirmation, and allocation.",
    },
    {
      q: "Is there an upfront payment discount?",
      a: "Yes, an official 10% discount is granted on 100% upfront payment of the total land cost.",
    },
    {
      q: "Who is the official developer?",
      a: "Royal Swiss City Lahore is exclusively developed and engineered by HABIB RAFIQ CONSTRUCTION PVT LTD, with 60+ years of national infrastructure excellence.",
    },
    {
      q: "What are the development charges & prime location fees?",
      a: "The payment plan covers land cost. Development charges are PKR 300,000/- per Marla. Corner, Boulevard, or Park-facing plots carry a 10% category surcharge.",
    },
  ];

  return (
    <main className="walkthrough-page payment-plan-page compact-layout">
      {/* Self-referencing Canonical & Technical SEO */}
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

      {/* Ultra-Compact Hero Header (No wasted vertical height) */}
      <section className="plan-ultra-hero">
        <div className="plan-ultra-hero-inner">
          <div className="plan-ultra-kicker">
            <Sparkles size={12} color="#b2996a" />
            <span>OFFICIAL 4-YEAR INSTALLMENT SCHEDULE • PRE-LAUNCH</span>
          </div>
          <h1 className="plan-ultra-title">Royal Swiss City Lahore — Payment Plan</h1>
          <p className="plan-ultra-sub">
            Pre-launch residential plots engineered by <strong>HABIB RAFIQ CONSTRUCTION PVT LTD</strong>. 48 monthly installments with 10% upfront payment discount.
          </p>
        </div>
      </section>

      {/* Compact Main Container */}
      <div className="plan-compact-container">

        {/* Core Pricing: Prominent Desktop Table & Mobile Stacked Cards */}
        <section id="pricing" className="plan-core-section">

          {/* Desktop Table (> 768px): Prominent, Crisp, High-Contrast */}
          <div className="plan-desktop-table-wrapper">
            <table className="plan-luxury-table">
              <thead>
                <tr>
                  <th style={{ width: "20%" }}>Plot Size</th>
                  <th style={{ width: "16%" }}>Total Price (Land)</th>
                  <th style={{ width: "16%" }}>Down Payment</th>
                  <th style={{ width: "16%" }}>Confirmation (45 Days)</th>
                  <th style={{ width: "16%" }}>Allocation</th>
                  <th style={{ width: "16%", textAlign: "right" }}>48 Monthly Installments</th>
                </tr>
              </thead>
              <tbody>
                {residentialPlots.map((plot, idx) => (
                  <tr key={plot.size} className={idx % 2 === 0 ? "row-even" : "row-odd"}>
                    <td>
                      <div className="plot-size-cell">
                        <span className="plot-size-name">{plot.size}</span>
                        <span className="plot-badge-label">{plot.badge}</span>
                      </div>
                      <span className="plot-cat-name">{plot.category}</span>
                    </td>
                    <td>
                      <span className="price-primary">PKR {plot.totalPrice}</span>
                    </td>
                    <td>
                      <span className="price-regular">PKR {plot.downPayment}</span>
                    </td>
                    <td>
                      <span className="price-regular">PKR {plot.confirmation}</span>
                    </td>
                    <td>
                      <span className="price-regular">PKR {plot.allocation}</span>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <span className="monthly-highlight-badge">
                        PKR {plot.monthlyInstallment} <small>/ mo</small>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Quick Footnote Ribbon inside Table Wrapper */}
            <div className="plan-policy-ribbon desktop">
              <div className="policy-item">
                <span className="policy-label">Development Charges:</span>
                <span className="policy-val">PKR 300,000 / Marla</span>
              </div>
              <span className="policy-sep" />
              <div className="policy-item">
                <span className="policy-label">Category Surcharge:</span>
                <span className="policy-val">+10% Corner / Boulevard / Park Facing</span>
              </div>
              <span className="policy-sep" />
              <div className="policy-item">
                <span className="policy-label">Upfront Discount:</span>
                <span className="policy-val gold">10% Off on 100% Full Payment</span>
              </div>
            </div>
          </div>

          {/* Mobile Stacked Cards (<= 768px): Zero horizontal scroll, prioritizes Total, Down & Monthly */}
          <div className="plan-mobile-cards-wrapper">
            {residentialPlots.map((plot) => (
              <div key={plot.size} className="plan-mobile-card">
                {/* Card Header */}
                <div className="mobile-card-header">
                  <div>
                    <span className="mobile-card-size">{plot.size}</span>
                    <span className="mobile-card-badge">{plot.badge}</span>
                  </div>
                  <div className="mobile-card-total-box">
                    <span className="mobile-total-label">Total Price</span>
                    <span className="mobile-total-value">PKR {plot.totalPrice}</span>
                  </div>
                </div>

                {/* Priority Highlight Box: Down Payment & Monthly */}
                <div className="mobile-card-priority-row">
                  <div className="mobile-priority-col">
                    <span className="priority-label">Down Payment</span>
                    <span className="priority-value">PKR {plot.downPayment}</span>
                  </div>
                  <div className="mobile-priority-col highlight">
                    <span className="priority-label">Monthly Installment</span>
                    <span className="priority-value gold">PKR {plot.monthlyInstallment} <small>/ mo</small></span>
                  </div>
                </div>

                {/* Secondary Schedule Details */}
                <div className="mobile-card-schedule-grid">
                  <div className="schedule-item">
                    <span className="sched-label">Confirmation (45 Days)</span>
                    <span className="sched-val">PKR {plot.confirmation}</span>
                  </div>
                  <div className="schedule-item">
                    <span className="sched-label">Allocation</span>
                    <span className="sched-val">PKR {plot.allocation}</span>
                  </div>
                  <div className="schedule-item full">
                    <span className="sched-label">Schedule Duration</span>
                    <span className="sched-val">{plot.tenure}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Mobile Policy Card: Fully Styled, Rounded, High Contrast */}
            <div className="plan-policy-ribbon mobile">
              <div className="policy-item">
                <span className="policy-label">Development Charges</span>
                <span className="policy-val">PKR 300,000 / Marla</span>
              </div>
              <div className="policy-divider" />
              <div className="policy-item">
                <span className="policy-label">Category Surcharge</span>
                <span className="policy-val">+10% Corner / Boulevard / Park</span>
              </div>
              <div className="policy-divider" />
              <div className="policy-item">
                <span className="policy-label">Upfront Discount</span>
                <span className="policy-val gold">10% Off on 100% Full Payment</span>
              </div>
            </div>
          </div>
        </section>

        {/* Consolidated 4-Step Allotment Progress Bar (Ultra-Compact) */}
        <section className="plan-process-strip">
          <div className="process-strip-inner">
            <span className="process-strip-title">4-STEP JOURNEY:</span>
            <div className="process-strip-steps">
              {compactSteps.map((s, idx) => (
                <div key={s.num} className="process-strip-step">
                  <span className="step-badge">{s.num}</span>
                  <div className="step-text">
                    <span className="step-name">{s.label}</span>
                    <span className="step-sub">{s.detail}</span>
                  </div>
                  {idx < compactSteps.length - 1 && <span className="step-arrow">→</span>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compact Collapsible Dual Accordions: Terms & FAQs (Takes minimal height when closed) */}
        <section className="plan-accordions-row">
          {/* Terms & Conditions Accordion */}
          <div className="plan-accordion-box">
            <button
              className="plan-accordion-header"
              onClick={() => setTermsExpanded(!termsExpanded)}
              aria-expanded={termsExpanded}
            >
              <div className="header-left">
                <FileText size={15} color="#b2996a" />
                <span className="header-title">Official Terms & Allotment Conditions</span>
              </div>
              <ChevronDown
                size={15}
                color="#b2996a"
                style={{
                  transform: termsExpanded ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              />
            </button>

            {termsExpanded && (
              <div className="plan-accordion-body">
                <ul className="terms-mini-list">
                  {termsAndConditions.map((term, i) => (
                    <li key={i}>{term}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* FAQs Accordion */}
          <div className="plan-accordion-box">
            <button
              className="plan-accordion-header"
              onClick={() => setFaqExpanded(!faqExpanded)}
              aria-expanded={faqExpanded}
            >
              <div className="header-left">
                <HelpCircle size={15} color="#b2996a" />
                <span className="header-title">Frequently Asked Questions ({faqs.length})</span>
              </div>
              <ChevronDown
                size={15}
                color="#b2996a"
                style={{
                  transform: faqExpanded ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.2s ease",
                }}
              />
            </button>

            {faqExpanded && (
              <div className="plan-accordion-body">
                <div className="faq-mini-stack">
                  {faqs.map((faq, i) => (
                    <div key={i} className="faq-mini-item">
                      <strong className="faq-mini-q">{faq.q}</strong>
                      <p className="faq-mini-a">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Corporate Trust & Download Action Bar (Compact, Punchy, High Conversion) */}
        <section className="plan-action-bar">
          <div className="action-bar-left">
            <ShieldCheck size={18} color="#b2996a" style={{ flexShrink: 0 }} />
            <p className="safety-note">
              <strong>Official Payment Security:</strong> All pay orders must be exclusively made to <strong>HABIB RAFIQ CONSTRUCTION PVT LTD</strong>. Barcode-verified receipts issued.
            </p>
          </div>

          <div className="action-bar-right">
            <a
              href="/OFFICIAL_RSC_PAYMENT_PLAN.pdf"
              download="OFFICIAL_RSC_PAYMENT PLAN.pdf"
              className="action-btn-download"
            >
              <Download size={15} />
              <span>Download Official PDF</span>
            </a>
            <a href="/enquire" className="action-btn-enquire">
              <span>Book Consultation</span>
              <ArrowRight size={14} />
            </a>
          </div>
        </section>

      </div>

      {/* Slim Mobile Sticky Bottom Bar (Call, WhatsApp, Enquire) - <= 768px */}
      <aside className="plan-mobile-sticky-bar" aria-label="Quick Contact Bar">
        <a href="tel:+923000000000" className="sticky-action-btn" aria-label="Call Royal Swiss City">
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
        <a href="/enquire" className="sticky-action-btn enquire" aria-label="Enquire Online">
          <Send size={15} />
          <span>Enquire</span>
        </a>
      </aside>

      <SiteFooter />
    </main>
  );
}
