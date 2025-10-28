import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Mail, Search, TrendingUp, TrendingDown } from "lucide-react";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import MobileMenu from "../MobileMenu/MobileMenu";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      {/* Top Ticker */}
      <div className="border-b" style={{ borderColor: "var(--color-border)" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-3 text-xs sm:text-sm md:justify-between">
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span style={{ color: "var(--color-text-secondary)" }}>Active Currencies</span>
              <span className="font-medium" style={{ color: "var(--color-text)" }}>19305</span>
              <TrendingUp className="h-3.5 w-3.5 text-green-600" />
            </div>
            <div className="hidden h-4 w-px md:block" style={{ backgroundColor: "var(--color-border)" }}></div>
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span style={{ color: "var(--color-text-secondary)" }}>Market Cap</span>
              <span className="font-medium" style={{ color: "var(--color-text)" }}>$3,751,695,779,906.20</span>
              <TrendingUp className="h-3.5 w-3.5 text-green-600" />
            </div>
            <div className="hidden h-4 w-px md:block" style={{ backgroundColor: "var(--color-border)" }}></div>
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span style={{ color: "var(--color-text-secondary)" }}>Bitcoin Share</span>
              <span className="font-medium" style={{ color: "var(--color-text)" }}>57.60%</span>
              <TrendingUp className="h-3.5 w-3.5 text-green-600" />
            </div>
            <div className="hidden h-4 w-px md:block" style={{ backgroundColor: "var(--color-border)" }}></div>
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span style={{ color: "var(--color-text-secondary)" }}>24h Market Cap Change</span>
              <span className="font-medium" style={{ color: "var(--color-text)" }}>$-4.26</span>
              <TrendingDown className="h-3.5 w-3.5 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Header / Nav */}
      <header className="sticky top-0 z-30 border-b backdrop-blur-md" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-background)" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border shadow-sm transition-transform active:scale-95 md:hidden"
                style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" style={{ color: "var(--color-primary)" }} />
              </button>
              <Link to="/" className="flex items-center gap-2" style={{ color: "var(--color-text)" }}>
                <img src="/coinsae-logo.svg" alt="coinsae" className="h-8" />
              </Link>
            </div>

            <nav className="hidden items-center gap-6 md:flex">
              <Link className="cursor-pointer font-medium transition-colors hover:opacity-80" style={{ fontSize: "16px", lineHeight: "16px", color: "var(--color-text)" }} to="#">
                News
              </Link>
              <Link className="cursor-pointer font-medium transition-colors hover:opacity-80" style={{ fontSize: "16px", lineHeight: "16px", color: "var(--color-text)" }} to="#">
                Markets
              </Link>
              <Link className="cursor-pointer font-medium transition-colors hover:opacity-80" style={{ fontSize: "16px", lineHeight: "16px", color: "var(--color-text)" }} to="#">
                Predictions
              </Link>
              <Link className="cursor-pointer font-medium transition-colors hover:opacity-80" style={{ fontSize: "16px", lineHeight: "16px", color: "var(--color-text)" }} to="#">
                Guides
              </Link>
              <Link className="cursor-pointer font-medium transition-colors hover:opacity-80" style={{ fontSize: "16px", lineHeight: "16px", color: "var(--color-text)" }} to="#">
                Newsletter
              </Link>
              <Link className="cursor-pointer font-medium transition-colors hover:opacity-80" style={{ fontSize: "16px", lineHeight: "16px", color: "var(--color-text)" }} to="#">
                Podcast
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <button className="hidden cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium shadow-sm transition-colors hover:opacity-80 md:inline-flex" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
                <Mail className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
                Subscribe
              </button>
              <ThemeToggle />
              <button className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border shadow-sm transition-transform active:scale-95" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
                <Search className="h-5 w-5" style={{ color: "var(--color-primary)" }} />
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

