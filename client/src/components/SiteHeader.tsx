import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Menu, X, ChevronRight, Phone, MessageSquare } from "lucide-react";

interface SiteHeaderProps {
  scrolled?: boolean;
  forceScrolled?: boolean;
}

export function SiteHeader({ scrolled = false, forceScrolled = false }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const normalizedPath = (location.replace(/\/+$/, "") || "/").toLowerCase();
  const isScrolled = forceScrolled || scrolled;

  // Mobile Swipe Gesture: Swipe left-to-right to open, swipe right-to-left to close
  useEffect(() => {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartTime = 0;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchStartTime = Date.now();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (e.changedTouches.length !== 1) return;
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;
      const duration = Date.now() - touchStartTime;

      // Only trigger if horizontal swipe is dominant (prevents triggering during vertical scroll)
      if (Math.abs(deltaX) > Math.abs(deltaY) * 1.25 && duration < 700) {
        // Swipe Left-to-Right starting from left edge / left third: OPEN drawer
        if (!menuOpen && deltaX > 50 && touchStartX < Math.max(100, window.innerWidth * 0.35)) {
          setMenuOpen(true);
        }
        // Swipe Right-to-Left: CLOSE drawer
        else if (menuOpen && deltaX < -45) {
          setMenuOpen(false);
        }
      }
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [menuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const leftNav = [
    { label: "HOME", href: "/" },
    { label: "DEVELOPER", href: "/developer" },
    { label: "THE CITY", href: "/the-city" },
    { label: "LOCATION", href: "/location" },
  ];

  const rightNav = [
    { label: "PAYMENT PLAN", href: "/payment-plan" },
    { label: "BUSINESS SALES ASSOCIATES", href: "/#partner" },
    { label: "GALLERY", href: "/#features" },
    { label: "FAQS", href: "/faq" },
    { label: "CONTACT US", href: "/enquire" },
  ];

  const allNavLinks = [...leftNav, ...rightNav];

  return (
    <>
      <header className={`walk-header luxury-ribbon-header ${isScrolled ? "is-scrolled" : ""}`}>
        {/* Desktop Luxury Top Bar (> 920px) - Attached to Top */}
        <div className="luxury-topbar-desktop">
          {/* Continuous Metallic Gold Trim Line (Rendered behind logo) */}
          <div className="luxury-bar-gold-line" />

          {/* Continuous Deep Royal Navy Undercarriage (Rendered behind logo) */}
          <div className="luxury-bar-navy-underlayer" />

          <div className="luxury-topbar-inner">
            {/* Desktop Left Corner Official Logo (In front of ribbon) */}
            <div className="luxury-center-anchor">
              {/* Compact official medallion crest in the left corner */}
              <a href="/" className="luxury-official-logo-link" aria-label="Royal Swiss City Home">
                <img
                  src="/logo.webp?v=2"
                  alt="Royal Swiss City Official Logo"
                  className="luxury-official-logo-img"
                  width={98}
                  height={98}
                  loading="eager"
                />
              </a>
            </div>

            <span className="luxury-brand-nav-sep" aria-hidden="true" />

            {/* Navigation anchored beside the left-corner logo */}
            <nav className="luxury-nav-group luxury-nav-right" aria-label="Primary Navigation">
              {allNavLinks.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? normalizedPath === "/"
                    : !item.href.startsWith("/#") && normalizedPath === item.href;

                return (
                  <div key={item.label} className="luxury-nav-item-wrapper">
                    <a
                      href={item.href}
                      className={`luxury-nav-link ${isActive ? "is-active" : ""}`}
                    >
                      {item.label}
                    </a>
                    {idx < allNavLinks.length - 1 && <span className="luxury-nav-divider" />}
                  </div>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Mobile Luxury Bar (<= 920px) - Attached to Top */}
        <div className="luxury-topbar-mobile">
          <button
            className="luxury-mobile-menu-btn"
            aria-label="Open Navigation Menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={22} color="#0B1E2B" />
          </button>

          <a href="/" className="luxury-mobile-center-logo" aria-label="Royal Swiss City Home">
            <img
              src="/logo.webp?v=2"
              alt="Royal Swiss City Official Logo"
              className="luxury-mobile-clean-logo"
              width={100}
              height={100}
            />
          </a>

          <a href="/enquire" className="luxury-mobile-enquire-btn">
            CONTACT US
          </a>
        </div>

        {/* Global SVG Gradients */}
        <svg width="0" height="0" style={{ position: "absolute", visibility: "hidden" }}>
          <defs>
            <linearGradient id="goldGradFull" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#96743c" />
              <stop offset="25%" stopColor="#dfba73" />
              <stop offset="50%" stopColor="#fff1c2" />
              <stop offset="75%" stopColor="#dfba73" />
              <stop offset="100%" stopColor="#96743c" />
            </linearGradient>
            <linearGradient id="navyGradFull" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#07233B" />
              <stop offset="100%" stopColor="#031422" />
            </linearGradient>
          </defs>
        </svg>
      </header>

      {/* Luxury Mobile Navigation Drawer */}
      <div className={`luxury-mobile-drawer ${menuOpen ? "open" : ""}`} role="dialog" aria-modal="true" aria-label="Mobile Navigation">
        <div className="luxury-drawer-backdrop" onClick={() => setMenuOpen(false)} />
        <div className="luxury-drawer-content">
          <div className="luxury-drawer-header">
            <div className="luxury-drawer-brand">
              <img src="/logo.webp?v=2" alt="Royal Swiss City" width={68} height={68} />
              <div>
                <span className="luxury-drawer-title">ROYAL SWISS CITY</span>
                <span className="luxury-drawer-sub">HABIB RAFIQ CONSTRUCTION PVT LTD</span>
              </div>
            </div>
            <button className="luxury-drawer-close" onClick={() => setMenuOpen(false)} aria-label="Close Menu">
              <X size={22} color="#b2996a" />
            </button>
          </div>

          <div className="luxury-drawer-divider" />

          <nav className="luxury-drawer-nav">
            {allNavLinks.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                className="luxury-drawer-link"
                onClick={() => setMenuOpen(false)}
              >
                <span className="luxury-drawer-num">0{index + 1}</span>
                <span className="luxury-drawer-label">{item.label}</span>
                <ChevronRight size={16} className="luxury-drawer-arrow" />
              </a>
            ))}
          </nav>

          <div className="luxury-drawer-footer">
            <a href="tel:+9242111777588" className="luxury-drawer-action-btn">
              <Phone size={15} />
              <span>Call Us</span>
            </a>
            <a
              href="https://wa.me/923111777558"
              target="_blank"
              rel="noopener noreferrer"
              className="luxury-drawer-action-btn gold"
            >
              <MessageSquare size={15} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default SiteHeader;
