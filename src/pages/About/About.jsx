import React, { useMemo } from "react";
import { Target, Users, TrendingUp, Shield } from "lucide-react";
import SEO from "../../components/SEO/SEO";
import { SITE_NAME, resolveCanonical } from "../../config/seo";

export default function About() {
  const structuredData = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `${SITE_NAME} About`,
    url: resolveCanonical("/about"),
    description: "Learn how coinsae delivers accurate cryptocurrency journalism, market research, and investor education.",
  }), []);

  return (
    <>
      <SEO
        title={`About ${SITE_NAME}`}
        description="Discover the mission, team, and values driving coinsae's cryptocurrency news and research platform."
        canonical="/about"
        openGraph={{ type: "article" }}
        structuredData={structuredData}
      />
      <main style={{ backgroundColor: "var(--color-background)", minHeight: "calc(100vh - 200px)" }}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1
            className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
            style={{
              fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif",
              color: "var(--color-text)",
            }}
          >
            About coinsae
          </h1>
          <p className="mx-auto max-w-2xl text-lg" style={{ color: "var(--color-text-secondary)" }}>
            Your trusted source for cryptocurrency news, analysis, and insights in the ever-evolving digital asset landscape.
          </p>
        </div>

        {/* Mission Section */}
        <div className="mb-16 overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
          <div className="p-8 sm:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                <Target className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                Our Mission
              </h2>
            </div>
            <p className="mb-4 text-lg leading-relaxed" style={{ color: "var(--color-text)" }}>
              At coinsae, we're dedicated to empowering individuals with accurate, timely, and comprehensive information about cryptocurrencies and blockchain technology. We believe that informed investors make better decisions, and our mission is to democratize access to high-quality crypto intelligence.
            </p>
            <p className="text-lg leading-relaxed" style={{ color: "var(--color-text)" }}>
              Whether you're a seasoned trader or just starting your crypto journey, we provide the tools, insights, and analysis you need to navigate the complex world of digital assets with confidence.
            </p>
          </div>
        </div>

        {/* Values Grid */}
        <div className="mb-16">
          <h2 className="mb-8 text-center text-3xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
            What We Stand For
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {/* Accuracy */}
            <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <div className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-3 text-xl font-semibold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Accuracy & Trust
                </h3>
                <p style={{ color: "var(--color-text-secondary)" }}>
                  We verify all information before publication and maintain strict editorial standards to ensure you receive reliable, fact-checked content.
                </p>
              </div>
            </div>

            {/* Transparency */}
            <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <div className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <Users className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-3 text-xl font-semibold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Transparency
                </h3>
                <p style={{ color: "var(--color-text-secondary)" }}>
                  We clearly disclose our sources, methodologies, and any potential conflicts of interest to maintain your trust and confidence.
                </p>
              </div>
            </div>

            {/* Innovation */}
            <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <div className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-3 text-xl font-semibold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Innovation
                </h3>
                <p style={{ color: "var(--color-text-secondary)" }}>
                  We continuously improve our platform with cutting-edge tools and features to help you stay ahead in the dynamic crypto market.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* What We Offer */}
        <div className="mb-16 overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
          <div className="p-8 sm:p-12">
            <h2 className="mb-6 text-2xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
              What We Offer
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex gap-3">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--color-primary)" }}></div>
                <div>
                  <h3 className="mb-1 font-semibold" style={{ color: "var(--color-text)" }}>Breaking News</h3>
                  <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                    Real-time updates on market movements, regulatory changes, and industry developments
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--color-primary)" }}></div>
                <div>
                  <h3 className="mb-1 font-semibold" style={{ color: "var(--color-text)" }}>Market Analysis</h3>
                  <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                    In-depth technical and fundamental analysis of major cryptocurrencies and trends
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--color-primary)" }}></div>
                <div>
                  <h3 className="mb-1 font-semibold" style={{ color: "var(--color-text)" }}>Educational Content</h3>
                  <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                    Beginner-friendly guides and advanced tutorials on blockchain technology
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--color-primary)" }}></div>
                <div>
                  <h3 className="mb-1 font-semibold" style={{ color: "var(--color-text)" }}>Comparison Tools</h3>
                  <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                    Side-by-side cryptocurrency comparisons to help you make informed decisions
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--color-primary)" }}></div>
                <div>
                  <h3 className="mb-1 font-semibold" style={{ color: "var(--color-text)" }}>Market Data</h3>
                  <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                    Live price tracking, historical charts, and comprehensive market statistics
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full" style={{ backgroundColor: "var(--color-primary)" }}></div>
                <div>
                  <h3 className="mb-1 font-semibold" style={{ color: "var(--color-text)" }}>Expert Insights</h3>
                  <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                    Commentary from industry leaders, analysts, and blockchain experts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
            Our Team
          </h2>
          <p className="mx-auto max-w-2xl" style={{ color: "var(--color-text-secondary)" }}>
            coinsae is powered by a diverse team of journalists, blockchain developers, financial analysts, and crypto enthusiasts who are passionate about making cryptocurrency accessible to everyone. Our editorial team has decades of combined experience in financial journalism, technology, and digital assets.
          </p>
        </div>

        {/* CTA */}
        <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
          <div className="bg-gradient-to-r from-[#D98C45] to-[#E9A05F] p-8 text-center text-white sm:p-12">
            <h2 className="mb-4 text-3xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}>
              Join Our Community
            </h2>
            <p className="mb-6 text-lg">
              Stay informed with the best crypto stories delivered to your inbox daily.
            </p>
            <button className="cursor-pointer bg-white px-8 py-3 font-semibold transition hover:bg-white/95" style={{ color: "var(--color-primary)" }}>
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>
      </main>
    </>
  );
}

