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
    <footer style={{ background: "linear-gradient(180deg, #feecdb 0, #fbe1c9 100%)" }}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div>
            <h4 className="mb-3 text-sm font-semibold" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif" }}>
              Sections
            </h4>
            <ul className="space-y-2 text-sm text-[#1A1A1A]">
              <li>
                <Link to="#" className="hover:text-[#AD4409]" style={{ color: "#1A1A1A" }}>
                  News
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#AD4409]" style={{ color: "#1A1A1A" }}>
                  Markets
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#AD4409]" style={{ color: "#1A1A1A" }}>
                  Predictions
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#AD4409]" style={{ color: "#1A1A1A" }}>
                  Guides
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif" }}>
              Resources
            </h4>
            <ul className="space-y-2 text-sm text-[#1A1A1A]">
              <li>
                <Link to="#" className="hover:text-[#AD4409]" style={{ color: "#1A1A1A" }}>
                  About
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#AD4409]" style={{ color: "#1A1A1A" }}>
                  Careers
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#AD4409]" style={{ color: "#1A1A1A" }}>
                  Advertise
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#AD4409]" style={{ color: "#1A1A1A" }}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif" }}>
              Legal
            </h4>
            <ul className="space-y-2 text-sm text-[#1A1A1A]">
              <li>
                <Link to="#" className="hover:text-[#AD4409]" style={{ color: "#1A1A1A" }}>
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#AD4409]" style={{ color: "#1A1A1A" }}>
                  Terms
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#AD4409]" style={{ color: "#1A1A1A" }}>
                  Cookies
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-[#AD4409]" style={{ color: "#1A1A1A" }}>
                  Disclosures
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif" }}>
              Follow
            </h4>
            <div className="flex items-center gap-3">
              <Link to="#" aria-label="Twitter" className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 shadow-sm hover:bg-[#FAECE1]">
                <Twitter className="h-4 w-4 text-[#D98C45]" />
              </Link>
              <Link to="#" aria-label="YouTube" className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 shadow-sm hover:bg-[#FAECE1]">
                <Youtube className="h-4 w-4 text-[#D98C45]" />
              </Link>
              <Link to="#" aria-label="LinkedIn" className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 shadow-sm hover:bg-[#FAECE1]">
                <Linkedin className="h-4 w-4 text-[#D98C45]" />
              </Link>
              <Link to="#" aria-label="RSS" className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 shadow-sm hover:bg-[#FAECE1]">
                <Rss className="h-4 w-4 text-[#D98C45]" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-[#FDECDD] p-6">
          <h4 className="mb-3 text-sm font-semibold text-[#AD4409]" style={{ fontFamily: "'Inter','Space Grotesk',system-ui,sans-serif" }}>
            Disclaimer:
          </h4>
          <p className="text-sm leading-relaxed text-[#1A1A1A]">
            AMBCrypto's content is meant to be informational in nature and should not be interpreted as investment advice. Trading, buying or selling cryptocurrencies should be considered a high-risk investment and every reader is advised to do their own research before making any decisions.
          </p>
        </div>

        <div className="mt-8 border-t border-[#D6BEA8]/60 pt-6 text-xs text-[#1A1A1A]">
          <p>
            (c) <span id="year"></span> Coinsea. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
