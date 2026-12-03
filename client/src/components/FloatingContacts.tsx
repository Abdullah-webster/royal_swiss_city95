import { Phone, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "wouter";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export default function FloatingContacts() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  const [location] = useLocation();

  useEffect(() => {
    let rafId = 0;

    const checkVisibility = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const heroEl = document.querySelector(
          '.hero-capsule-stage, .walk-hero, .location-ultra-hero, .plan-ultra-hero, [data-hero-section="true"]'
        );
        let isOnHero = false;
        if (heroEl) {
          const isSticky = window.getComputedStyle(heroEl).position === "sticky";
          if (isSticky && heroEl.nextElementSibling) {
            isOnHero = heroEl.nextElementSibling.getBoundingClientRect().top > window.innerHeight * 0.45;
          } else {
            isOnHero = heroEl.getBoundingClientRect().bottom > Math.max(window.innerHeight * 0.45, 300);
          }
        }

        const bottomBar =
          document.querySelector(".footer-bottom-bar") ||
          document.querySelector(".walk-footer");
        let isOverFooterBar = false;
        if (bottomBar) {
          const rect = bottomBar.getBoundingClientRect();
          isOverFooterBar = rect.top < window.innerHeight - 12 && rect.bottom > 0;
        }

        const shouldHide = isOnHero || isOverFooterBar;
        setIsHidden(shouldHide);
        if (shouldHide) {
          setIsExpanded(false);
        }
      });
    };

    checkVisibility();
    const timer = window.setTimeout(checkVisibility, 300);
    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
      window.removeEventListener("scroll", checkVisibility);
      window.removeEventListener("resize", checkVisibility);
    };
  }, [location]);

  const contacts = [
    {
      id: "whatsapp",
      icon: WhatsAppIcon,
      label: "WhatsApp",
      href: "https://wa.me/923111777558",
      bgColor: "#25D366",
      external: true,
    },
    {
      id: "call",
      icon: Phone,
      label: "Call",
      href: "tel:+9242111777588",
      bgColor: "#1d4ed8",
      external: false,
    },
    {
      id: "email",
      icon: Mail,
      label: "Email",
      href: "mailto:info@royalswisscity.com",
      bgColor: "#dc2626",
      external: false,
    },
  ];

  return (
    <div
      className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 transition-all duration-300"
      style={{
        opacity: isHidden ? 0 : 1,
        pointerEvents: isHidden ? "none" : "auto",
        transform: isHidden ? "translateY(12px) scale(0.9)" : "translateY(0) scale(1)",
      }}
      aria-hidden={isHidden}
    >
      {/* Contact Buttons */}
      {isExpanded &&
        contacts.map((contact, index) => (
          <a
            key={contact.id}
            href={contact.href}
            target={contact.external ? "_blank" : undefined}
            rel={contact.external ? "noopener noreferrer" : undefined}
            className="flex items-center justify-center w-12 h-12 text-white rounded-full shadow-xl transition-all duration-300 hover:scale-110"
            style={{
              backgroundColor: contact.bgColor,
              animationDelay: `${index * 50}ms`,
            }}
            aria-label={contact.label}
            title={contact.label}
          >
            <contact.icon className="w-5 h-5" />
          </a>
        ))}

      {/* Main Toggle Button */}
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-center w-14 h-14 rounded-full transition-all duration-300 hover:scale-105"
        style={{
          backgroundColor: "transparent",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          color: "#b2996a",
          border: "1.5px solid rgba(178, 153, 106, 0.65)",
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
        }}
        title="Contact Options"
        aria-label="Contact Options"
        tabIndex={isHidden ? -1 : 0}
      >
        <svg
          className={`w-6 h-6 transition-transform duration-300 ${
            isExpanded ? "rotate-45" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
      </button>

      {/* Backdrop */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setIsExpanded(false)}
        />
      )}
    </div>
  );
}
