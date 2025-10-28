import React, { useMemo } from "react";
import { AlertTriangle, Info, DollarSign, Shield } from "lucide-react";
import SEO from "../../components/SEO/SEO";
import { SITE_NAME, resolveCanonical } from "../../config/seo";

export default function Disclaimer() {
  const structuredData = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${SITE_NAME} Investment Disclaimer`,
    url: resolveCanonical("/disclaimer"),
    description: "Understand the investment risks, limitations, and liability terms that govern coinsae's cryptocurrency coverage.",
  }), []);

  return (
    <>
      <SEO
        title={`${SITE_NAME} Disclaimer`}
        description="Review coinsae's investment disclaimer, risk disclosures, and editorial limitations before making trading decisions."
        canonical="/disclaimer"
        openGraph={{ type: "article" }}
        structuredData={structuredData}
      />
      <main style={{ backgroundColor: "var(--color-background)", minHeight: "calc(100vh - 200px)" }}>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: "var(--color-primary)" }}>
              <AlertTriangle className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1
            className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
            style={{
              fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif",
              color: "var(--color-text)",
            }}
          >
            Investment Disclaimer
          </h1>
          <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
            Important information about risks and limitations
          </p>
        </div>

        {/* Main Warning */}
        <div className="mb-8 overflow-hidden rounded-xl border-2 shadow-sm" style={{ borderColor: "#E9A05F", backgroundColor: "var(--color-card)" }}>
          <div className="bg-[#FFF4E5] p-6">
            <div className="flex gap-3">
              <AlertTriangle className="h-6 w-6 flex-shrink-0 text-[#AD4409]" />
              <div>
                <h2 className="mb-2 text-xl font-bold text-[#AD4409]" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif" }}>
                  High Risk Investment Warning
                </h2>
                <p className="text-[#AD4409]">
                  Trading, buying, or selling cryptocurrencies involves substantial risk and is not suitable for every investor. You may lose some or all of your invested capital. The high degree of leverage that is often obtainable in cryptocurrency trading can work against you as well as for you.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer Sections */}
        <div className="space-y-8">
          {/* Not Financial Advice */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <Info className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Not Financial Advice
                </h2>
              </div>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                The information provided on coinsae is for <strong>informational and educational purposes only</strong> and should not be interpreted as investment advice, financial advice, trading advice, or any other sort of advice.
              </p>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                Nothing contained on this website constitutes a solicitation, recommendation, endorsement, or offer by coinsae or any third party service provider to buy or sell any securities or other financial instruments in this or in any other jurisdiction.
              </p>
              <p style={{ color: "var(--color-text)" }}>
                All content on this website is information of a general nature and does not address the circumstances of any particular individual or entity. coinsae does not provide personalized investment advice or other financial advice.
              </p>
            </div>
          </div>

          {/* Do Your Own Research */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Do Your Own Research (DYOR)
                </h2>
              </div>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                Before making any investment decisions, we strongly advise you to:
              </p>
              <ul className="space-y-2 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Conduct your own thorough research and analysis</li>
                <li className="list-disc">Consult with qualified financial advisors</li>
                <li className="list-disc">Understand the specific risks associated with cryptocurrency investments</li>
                <li className="list-disc">Only invest money you can afford to lose</li>
                <li className="list-disc">Diversify your investment portfolio</li>
                <li className="list-disc">Stay informed about market conditions and regulatory changes</li>
              </ul>
            </div>
          </div>

          {/* Risks of Cryptocurrency */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <DollarSign className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Specific Risks of Cryptocurrency
                </h2>
              </div>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                Cryptocurrency investments carry unique risks including, but not limited to:
              </p>
              <ul className="space-y-2 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc"><strong>Extreme Volatility:</strong> Cryptocurrency prices can fluctuate dramatically in short periods</li>
                <li className="list-disc"><strong>Regulatory Risk:</strong> Changes in regulations can significantly impact cryptocurrency values</li>
                <li className="list-disc"><strong>Security Risks:</strong> Digital assets are vulnerable to hacking, theft, and technical failures</li>
                <li className="list-disc"><strong>Liquidity Risk:</strong> You may not be able to sell your assets quickly or at desired prices</li>
                <li className="list-disc"><strong>Technology Risk:</strong> Blockchain technology is still evolving and may have unforeseen issues</li>
                <li className="list-disc"><strong>Loss of Access:</strong> Losing private keys means permanent loss of funds</li>
                <li className="list-disc"><strong>Market Manipulation:</strong> Cryptocurrency markets may be subject to manipulation</li>
                <li className="list-disc"><strong>Lack of Insurance:</strong> Unlike traditional banking, cryptocurrency holdings are typically not insured</li>
              </ul>
            </div>
          </div>

          {/* Accuracy of Information */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                Accuracy and Completeness
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                While we strive to provide accurate and up-to-date information, coinsae makes no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the information, products, services, or related graphics contained on the website.
              </p>
              <p style={{ color: "var(--color-text)" }}>
                Market data, prices, charts, and other information may be delayed or inaccurate. Always verify information from multiple independent sources before making investment decisions.
              </p>
            </div>
          </div>

          {/* Third Party Content */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                Third-Party Content and Links
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                coinsae may contain links to third-party websites or content from external sources. We have no control over the nature, content, and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them.
              </p>
              <p style={{ color: "var(--color-text)" }}>
                We are not responsible for any losses or damages that may arise from your use of third-party websites or services.
              </p>
            </div>
          </div>

          {/* Past Performance */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                Past Performance
              </h2>
              <p style={{ color: "var(--color-text)" }}>
                Past performance is not indicative of future results. Historical price data, charts, and analysis do not guarantee future performance. All investments involve risk, and the value of your investment can go down as well as up.
              </p>
            </div>
          </div>

          {/* No Liability */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                Limitation of Liability
              </h2>
              <p style={{ color: "var(--color-text)" }}>
                Under no circumstance shall coinsae, its owners, employees, or contributors be liable for any direct, indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the website or any content therein.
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
            By using coinsae, you acknowledge that you have read and understood this disclaimer and agree to be bound by its terms.
          </p>
        </div>
      </div>
      </main>
    </>
  );
}

