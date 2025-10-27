import React from "react";
import { Link } from "react-router-dom";
import { Menu, Mail, Search, TrendingUp, TrendingDown } from "lucide-react";

export default function Header() {
  return (
    <>
      {/* Top Ticker */}
      <div className="border-b border-[#D6BEA8]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-3 text-xs sm:text-sm md:justify-between">
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span className="text-[#1A1A1A]/60">Active Currencies</span>
              <span className="font-medium text-[#1A1A1A]">19305</span>
              <TrendingUp className="h-3.5 w-3.5 text-green-600" />
            </div>
            <div className="hidden h-4 w-px bg-[#D6BEA8]/60 md:block"></div>
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span className="text-[#1A1A1A]/60">Market Cap</span>
              <span className="font-medium text-[#1A1A1A]">$3,751,695,779,906.20</span>
              <TrendingUp className="h-3.5 w-3.5 text-green-600" />
            </div>
            <div className="hidden h-4 w-px bg-[#D6BEA8]/60 md:block"></div>
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span className="text-[#1A1A1A]/60">Bitcoin Share</span>
              <span className="font-medium text-[#1A1A1A]">57.60%</span>
              <TrendingUp className="h-3.5 w-3.5 text-green-600" />
            </div>
            <div className="hidden h-4 w-px bg-[#D6BEA8]/60 md:block"></div>
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <span className="text-[#1A1A1A]/60">24h Market Cap Change</span>
              <span className="font-medium text-[#1A1A1A]">$-4.26</span>
              <TrendingDown className="h-3.5 w-3.5 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Header / Nav */}
      <header className="sticky top-0 z-30 border-b border-[#D6BEA8]/60 bg-[#FAECE1]/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <button className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 shadow-sm md:hidden">
                <Menu className="h-5 w-5 text-[#D98C45]" />
              </button>
              <Link to="/" className="flex items-center gap-2">
                <img src="/coinsea-logo.svg" alt="Coinsea" className="h-8" />
              </Link>
            </div>

            <nav className="hidden items-center gap-6 md:flex">
              <Link className="font-medium text-[#1A1A1A] hover:text-[#AD4409]" style={{ fontSize: "16px", lineHeight: "16px", color: "#1A1A1A" }} to="#">
                News
              </Link>
              <Link className="font-medium text-[#1A1A1A] hover:text-[#AD4409]" style={{ fontSize: "16px", lineHeight: "16px", color: "#1A1A1A" }} to="#">
                Markets
              </Link>
              <Link className="font-medium text-[#1A1A1A] hover:text-[#AD4409]" style={{ fontSize: "16px", lineHeight: "16px", color: "#1A1A1A" }} to="#">
                Predictions
              </Link>
              <Link className="font-medium text-[#1A1A1A] hover:text-[#AD4409]" style={{ fontSize: "16px", lineHeight: "16px", color: "#1A1A1A" }} to="#">
                Guides
              </Link>
              <Link className="font-medium text-[#1A1A1A] hover:text-[#AD4409]" style={{ fontSize: "16px", lineHeight: "16px", color: "#1A1A1A" }} to="#">
                Newsletter
              </Link>
              <Link className="font-medium text-[#1A1A1A] hover:text-[#AD4409]" style={{ fontSize: "16px", lineHeight: "16px", color: "#1A1A1A" }} to="#">
                Podcast
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              <button className="hidden items-center gap-2 rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 px-3 py-2 text-sm font-medium shadow-sm md:inline-flex">
                <Mail className="h-4 w-4 text-[#D98C45]" />
                Subscribe
              </button>
              <button className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D6BEA8]/70 bg-[#FDEBDA]/70 shadow-sm">
                <Search className="h-5 w-5 text-[#D98C45]" />
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
