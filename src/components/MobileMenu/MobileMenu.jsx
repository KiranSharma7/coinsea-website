import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, Home, Newspaper, TrendingUp, BookOpen, Mail, Podcast, Info, Phone, Shield } from "lucide-react";

export default function MobileMenu({ isOpen, onClose }) {
  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const menuItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Newspaper, label: "News", path: "#" },
    { icon: TrendingUp, label: "Markets", path: "#" },
    { icon: TrendingUp, label: "Predictions", path: "#" },
    { icon: BookOpen, label: "Guides", path: "#" },
    { icon: Mail, label: "Newsletter", path: "#" },
    { icon: Podcast, label: "Podcast", path: "#" },
  ];

  const footerLinks = [
    { icon: Info, label: "About", path: "/about" },
    { icon: Phone, label: "Contact", path: "/contact" },
    { icon: Shield, label: "Disclaimer", path: "/disclaimer" },
  ];

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-in Menu */}
      <div
        className={`fixed left-0 top-0 z-50 h-full w-[280px] transform transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ backgroundColor: "var(--color-card)" }}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b p-4" style={{ borderColor: "var(--color-border)" }}>
            <Link to="/" onClick={onClose} className="flex items-center gap-2">
              <img src="/coinsae-logo.svg" alt="coinsae" className="h-7" />
            </Link>
            <button
              onClick={onClose}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-opacity-80"
              style={{ backgroundColor: "var(--color-background)" }}
              aria-label="Close menu"
            >
              <X className="h-5 w-5" style={{ color: "var(--color-text)" }} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-1">
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={onClose}
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-all hover:translate-x-1"
                  style={{
                    color: "var(--color-text)",
                    backgroundColor: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "var(--color-background)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <item.icon className="h-5 w-5" style={{ color: "var(--color-primary)" }} />
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Divider */}
            <div className="my-4 h-px" style={{ backgroundColor: "var(--color-border)" }} />

            {/* Footer Links */}
            <div className="space-y-1">
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-text-secondary)" }}>
                More
              </p>
              {footerLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={onClose}
                  className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all hover:translate-x-1"
                  style={{
                    color: "var(--color-text)",
                    backgroundColor: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "var(--color-background)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <item.icon className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Subscribe CTA */}
          <div className="border-t p-4" style={{ borderColor: "var(--color-border)" }}>
            <Link
              to="#"
              onClick={onClose}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              <Mail className="h-4 w-4" />
              Subscribe to Newsletter
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

