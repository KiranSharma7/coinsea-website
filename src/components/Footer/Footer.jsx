import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Twitter, Youtube, Linkedin, Rss } from "lucide-react";

export default function Footer() {
  useEffect(() => {
    // Set current year
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }, []);

  return (
    <footer style={{ backgroundColor: "var(--color-card)" }}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div>
            <h4 className="mb-3 text-sm font-semibold" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif" }}>
              Sections
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="#" className="transition-colors" style={{ color: "var(--color-text)" }}>
                  News
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors" style={{ color: "var(--color-text)" }}>
                  Markets
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors" style={{ color: "var(--color-text)" }}>
                  Predictions
                </Link>
              </li>
              <li>
                <Link to="#" className="transition-colors" style={{ color: "var(--color-text)" }}>
                  Guides
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif" }}>
              Resources
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="cursor-pointer transition-colors hover:underline" style={{ color: "var(--color-text)" }}>
                  About
                </Link>
              </li>
              <li>
                <Link to="/editorial" className="cursor-pointer transition-colors hover:underline" style={{ color: "var(--color-text)" }}>
                  Editorial Policy
                </Link>
              </li>
              <li>
                <Link to="#" className="cursor-pointer transition-colors hover:underline" style={{ color: "var(--color-text)" }}>
                  Advertise
                </Link>
              </li>
              <li>
                <Link to="/contact" className="cursor-pointer transition-colors hover:underline" style={{ color: "var(--color-text)" }}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif" }}>
              Legal
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/privacy" className="cursor-pointer transition-colors hover:underline" style={{ color: "var(--color-text)" }}>
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="cursor-pointer transition-colors hover:underline" style={{ color: "var(--color-text)" }}>
                  Terms
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="cursor-pointer transition-colors hover:underline" style={{ color: "var(--color-text)" }}>
                  Cookies
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="cursor-pointer transition-colors hover:underline" style={{ color: "var(--color-text)" }}>
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif" }}>
              Follow
            </h4>
            <div className="flex items-center gap-3">
              <Link to="#" aria-label="Twitter" className="inline-flex h-9 w-9 items-center justify-center rounded-md border shadow-sm transition-colors" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)" }}>
                <Twitter className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
              </Link>
              <Link to="#" aria-label="YouTube" className="inline-flex h-9 w-9 items-center justify-center rounded-md border shadow-sm transition-colors" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)" }}>
                <Youtube className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
              </Link>
              <Link to="#" aria-label="LinkedIn" className="inline-flex h-9 w-9 items-center justify-center rounded-md border shadow-sm transition-colors" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)" }}>
                <Linkedin className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
              </Link>
              <Link to="#" aria-label="RSS" className="inline-flex h-9 w-9 items-center justify-center rounded-md border shadow-sm transition-colors" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)" }}>
                <Rss className="h-4 w-4" style={{ color: "var(--color-primary)" }} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 p-6" style={{ backgroundColor: "var(--color-card-alt)" }}>
          <h4 className="mb-3 text-sm font-semibold" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif", color: "var(--color-heading-hover)" }}>
            Disclaimer:
          </h4>
          <p className="text-sm leading-relaxed" style={{ color: "var(--color-text)" }}>
            coinsae content is meant to be informational in nature and should not be interpreted as investment advice. Trading, buying or selling cryptocurrencies should be considered a high-risk investment and every reader is advised to do their own research before making any decisions.
          </p>
        </div>

        <div className="mt-8 border-t pt-6 text-xs" style={{ borderColor: "var(--color-border)", color: "var(--color-text)" }}>
          <p>
            (c) <span id="year"></span> coinsae. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

