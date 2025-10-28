import React, { useMemo } from "react";
import { BookOpen, CheckCircle, Users, AlertCircle } from "lucide-react";
import SEO from "../../components/SEO/SEO";
import { SITE_NAME, resolveCanonical } from "../../config/seo";

export default function Editorial() {
  const structuredData = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${SITE_NAME} Editorial Policy`,
    url: resolveCanonical("/editorial"),
    description: "coinsae editorial standards outlining sourcing, verification, corrections, and conflict-of-interest policies.",
  }), []);

  return (
    <>
      <SEO
        title={`${SITE_NAME} Editorial Policy`}
        description="Review coinsae's editorial principles, fact-checking process, and conflict-of-interest guidelines."
        canonical="/editorial"
        openGraph={{ type: "article" }}
        structuredData={structuredData}
      />
      <main style={{ backgroundColor: "var(--color-background)", minHeight: "calc(100vh - 200px)" }}>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: "var(--color-primary)" }}>
              <BookOpen className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1
            className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
            style={{
              fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif",
              color: "var(--color-text)",
            }}
          >
            Editorial Policy
          </h1>
          <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
            Our commitment to accuracy, transparency, and journalistic integrity
          </p>
        </div>

        <div className="space-y-8">
          {/* Mission Statement */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                Our Editorial Mission
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                coinsae is committed to providing accurate, balanced, and comprehensive coverage of the cryptocurrency and blockchain industry. Our editorial mission is to inform, educate, and empower our readers with reliable information they can trust when making decisions in the digital asset space.
              </p>
              <p style={{ color: "var(--color-text)" }}>
                We strive to maintain the highest standards of journalism while remaining accessible to both newcomers and experienced cryptocurrency enthusiasts.
              </p>
            </div>
          </div>

          {/* Editorial Standards */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <CheckCircle className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Editorial Standards
                </h2>
              </div>

              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>Accuracy</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                We verify all facts before publication through multiple credible sources. Every article undergoes editorial review to ensure factual accuracy. When we make mistakes, we correct them promptly and transparently.
              </p>

              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>Independence</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                Our editorial content is independent from commercial interests. Advertisers and sponsors have no influence over our editorial decisions, content, or coverage. All sponsored content is clearly labeled as such.
              </p>

              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>Balance and Fairness</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                We present multiple perspectives on controversial topics and give all relevant parties an opportunity to respond to criticism or allegations. We avoid sensationalism and strive for balanced reporting.
              </p>

              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>Transparency</h3>
              <p style={{ color: "var(--color-text)" }}>
                We clearly identify all sources of information, distinguish between news and opinion, and disclose any potential conflicts of interest. Our reporters and editors adhere to strict ethical guidelines.
              </p>
            </div>
          </div>

          {/* Content Guidelines */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                Content Guidelines
              </h2>

              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>News Reporting</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                News articles are fact-based, objective reports of events and developments in the cryptocurrency industry. We:
              </p>
              <ul className="mb-4 space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Verify information through primary sources when possible</li>
                <li className="list-disc">Attribute information to credible sources</li>
                <li className="list-disc">Distinguish between confirmed facts and speculation</li>
                <li className="list-disc">Update stories as new information becomes available</li>
                <li className="list-disc">Include relevant context and background information</li>
              </ul>

              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>Analysis and Opinion</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                Analysis pieces and opinion columns are clearly labeled and separated from news content. These articles:
              </p>
              <ul className="mb-4 space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Are based on thorough research and factual foundations</li>
                <li className="list-disc">Include expert perspectives and credentials</li>
                <li className="list-disc">Acknowledge alternative viewpoints</li>
                <li className="list-disc">Are clearly attributed to individual authors</li>
              </ul>

              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>Educational Content</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                Guides, tutorials, and educational materials are:
              </p>
              <ul className="space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Written in clear, accessible language</li>
                <li className="list-disc">Reviewed by subject matter experts</li>
                <li className="list-disc">Updated regularly to reflect current best practices</li>
                <li className="list-disc">Free from promotional content</li>
              </ul>
            </div>
          </div>

          {/* Sources and Verification */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                Sources and Verification
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                We prioritize the following types of sources:
              </p>
              <ul className="mb-3 space-y-2 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc"><strong>Primary Sources:</strong> Official announcements, press releases, regulatory filings, blockchain data</li>
                <li className="list-disc"><strong>Expert Sources:</strong> Industry leaders, blockchain developers, financial analysts, academic researchers</li>
                <li className="list-disc"><strong>Official Channels:</strong> Verified social media accounts, official websites, company representatives</li>
                <li className="list-disc"><strong>Data Providers:</strong> Reputable cryptocurrency data and analytics platforms</li>
              </ul>
              <p style={{ color: "var(--color-text)" }}>
                We exercise caution with anonymous sources and clearly indicate when information cannot be independently verified.
              </p>
            </div>
          </div>

          {/* Corrections and Updates */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <AlertCircle className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Corrections and Updates
                </h2>
              </div>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                When we make errors, we correct them promptly and transparently:
              </p>
              <ul className="mb-3 space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Significant corrections are noted at the top of the article</li>
                <li className="list-disc">Minor corrections are made inline without disrupting the reading experience</li>
                <li className="list-disc">Updates to developing stories are clearly marked with timestamps</li>
                <li className="list-disc">We never silently change published content without disclosure</li>
              </ul>
              <p style={{ color: "var(--color-text)" }}>
                Readers can report errors or request corrections through our Contact page.
              </p>
            </div>
          </div>

          {/* Conflicts of Interest */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                Conflicts of Interest
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                To maintain our credibility and independence:
              </p>
              <ul className="space-y-2 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Our editorial staff must disclose any personal cryptocurrency holdings when writing about specific assets</li>
                <li className="list-disc">Staff members are prohibited from trading based on non-public information</li>
                <li className="list-disc">We do not accept payment for editorial coverage</li>
                <li className="list-disc">Journalists cannot write about companies in which they or close family members have financial interests</li>
                <li className="list-disc">All sponsored content, native advertising, and partnerships are clearly disclosed</li>
                <li className="list-disc">We maintain a separation between advertising and editorial departments</li>
              </ul>
            </div>
          </div>

          {/* User-Generated Content */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                User-Generated Content
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                User comments and contributions enrich our community, but they do not represent the views of coinsae. We moderate user content to:
              </p>
              <ul className="space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Remove spam, harassment, and abusive content</li>
                <li className="list-disc">Prevent the spread of misinformation</li>
                <li className="list-disc">Maintain a respectful and constructive environment</li>
                <li className="list-disc">Comply with legal requirements</li>
              </ul>
            </div>
          </div>

          {/* Editorial Team */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <Users className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Our Editorial Team
                </h2>
              </div>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                Our editorial team consists of experienced journalists, blockchain experts, and financial analysts who are passionate about accurate cryptocurrency reporting. Team members undergo continuous training on:
              </p>
              <ul className="space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Blockchain technology and cryptocurrency fundamentals</li>
                <li className="list-disc">Journalistic ethics and best practices</li>
                <li className="list-disc">Fact-checking methodologies</li>
                <li className="list-disc">Digital security and source protection</li>
              </ul>
            </div>
          </div>

          {/* Feedback and Accountability */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                Feedback and Accountability
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                We welcome feedback from our readers and the cryptocurrency community. If you have concerns about our editorial practices or content:
              </p>
              <ul className="mb-3 space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Contact us through our Contact page</li>
                <li className="list-disc">Email our editorial team at editorial@coinsae.com</li>
                <li className="list-disc">Report factual errors for correction</li>
                <li className="list-disc">Suggest topics for coverage</li>
              </ul>
              <p style={{ color: "var(--color-text)" }}>
                We review all feedback and take appropriate action to maintain our editorial standards.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 rounded-lg border-2 p-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)" }}>
          <p className="text-center text-sm" style={{ color: "var(--color-text-secondary)" }}>
            <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p className="mt-3 text-center text-sm" style={{ color: "var(--color-text-secondary)" }}>
            This Editorial Policy reflects our ongoing commitment to journalistic excellence and may be updated as our practices evolve.
          </p>
        </div>
      </div>
      </main>
    </>
  );
}

