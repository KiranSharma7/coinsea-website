import React, { useMemo } from "react";
import { Lock, Eye, Database, Share2 } from "lucide-react";
import SEO from "../../components/SEO/SEO";
import { SITE_NAME, resolveCanonical } from "../../config/seo";

export default function Privacy() {
  const structuredData = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "PrivacyPolicy",
    name: `${SITE_NAME} Privacy Policy`,
    url: resolveCanonical("/privacy"),
    description: "coinsae privacy policy covering personal data handling, cookies, and user rights.",
  }), []);

  return (
    <>
      <SEO
        title={`${SITE_NAME} Privacy Policy`}
        description="Learn how coinsae collects, stores, and protects your personal data across our cryptocurrency products."
        canonical="/privacy"
        openGraph={{ type: "article" }}
        structuredData={structuredData}
      />
      <main style={{ backgroundColor: "var(--color-background)", minHeight: "calc(100vh - 200px)" }}>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: "var(--color-primary)" }}>
              <Lock className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1
            className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
            style={{
              fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif",
              color: "var(--color-text)",
            }}
          >
            Privacy Policy
          </h1>
          <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                1. Introduction
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                At coinsae, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
              </p>
              <p style={{ color: "var(--color-text)" }}>
                Please read this Privacy Policy carefully. By using coinsae, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our Service.
              </p>
            </div>
          </div>

          {/* Information We Collect */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <Database className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  2. Information We Collect
                </h2>
              </div>

              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>2.1 Information You Provide</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                We collect information that you voluntarily provide when you:
              </p>
              <ul className="mb-4 space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Subscribe to our newsletter (name, email address)</li>
                <li className="list-disc">Create an account (username, email, password)</li>
                <li className="list-disc">Submit comments or feedback</li>
                <li className="list-disc">Contact us through our contact form</li>
                <li className="list-disc">Participate in surveys or promotions</li>
              </ul>

              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>2.2 Information Collected Automatically</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                When you visit our website, we automatically collect certain information:
              </p>
              <ul className="mb-4 space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Device information (browser type, operating system, device type)</li>
                <li className="list-disc">Usage data (pages visited, time spent, links clicked)</li>
                <li className="list-disc">IP address and approximate location</li>
                <li className="list-disc">Referral source (how you arrived at our site)</li>
                <li className="list-disc">Cookies and similar tracking technologies</li>
              </ul>

              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>2.3 Information from Third Parties</h3>
              <p style={{ color: "var(--color-text)" }}>
                We may receive information from third-party services such as analytics providers, advertising networks, and social media platforms if you interact with us through those channels.
              </p>
            </div>
          </div>

          {/* How We Use Information */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <Eye className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  3. How We Use Your Information
                </h2>
              </div>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                We use the information we collect for various purposes:
              </p>
              <ul className="space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">To provide, maintain, and improve our Service</li>
                <li className="list-disc">To personalize your experience and deliver relevant content</li>
                <li className="list-disc">To send newsletters and marketing communications (with your consent)</li>
                <li className="list-disc">To respond to your inquiries and provide customer support</li>
                <li className="list-disc">To detect, prevent, and address technical issues and security threats</li>
                <li className="list-disc">To analyze usage patterns and trends to improve our Service</li>
                <li className="list-disc">To comply with legal obligations and enforce our Terms of Service</li>
                <li className="list-disc">To send administrative information (updates, security alerts)</li>
              </ul>
            </div>
          </div>

          {/* Cookies and Tracking */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                4. Cookies and Tracking Technologies
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                We use cookies and similar tracking technologies to track activity on our Service and store certain information. Cookies are files with small amounts of data that are stored on your device.
              </p>
              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>Types of Cookies We Use:</h3>
              <ul className="mb-3 space-y-2 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc"><strong>Essential Cookies:</strong> Required for the website to function properly</li>
                <li className="list-disc"><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our site</li>
                <li className="list-disc"><strong>Functionality Cookies:</strong> Remember your preferences (theme, language)</li>
                <li className="list-disc"><strong>Advertising Cookies:</strong> Used to deliver relevant advertisements</li>
              </ul>
              <p style={{ color: "var(--color-text)" }}>
                You can instruct your browser to refuse all cookies or indicate when a cookie is being sent. However, if you do not accept cookies, some portions of our Service may not function properly.
              </p>
            </div>
          </div>

          {/* Information Sharing */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <Share2 className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  5. How We Share Your Information
                </h2>
              </div>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                We do not sell your personal information. We may share your information in the following situations:
              </p>
              <ul className="space-y-2 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc"><strong>Service Providers:</strong> With third-party vendors who perform services on our behalf (analytics, email delivery, hosting)</li>
                <li className="list-disc"><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                <li className="list-disc"><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
                <li className="list-disc"><strong>With Your Consent:</strong> When you explicitly agree to share information with third parties</li>
                <li className="list-disc"><strong>Aggregate Data:</strong> Anonymized, aggregate data that cannot identify you personally</li>
              </ul>
            </div>
          </div>

          {/* Data Security */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                6. Data Security
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
              </p>
              <ul className="mb-3 space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Encryption of data in transit and at rest</li>
                <li className="list-disc">Regular security assessments and updates</li>
                <li className="list-disc">Access controls and authentication requirements</li>
                <li className="list-disc">Employee training on data protection practices</li>
              </ul>
              <p style={{ color: "var(--color-text)" }}>
                However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your information, we cannot guarantee its absolute security.
              </p>
            </div>
          </div>

          {/* Your Rights */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                7. Your Privacy Rights
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                Depending on your location, you may have the following rights regarding your personal information:
              </p>
              <ul className="mb-3 space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc"><strong>Access:</strong> Request a copy of your personal information</li>
                <li className="list-disc"><strong>Correction:</strong> Request correction of inaccurate information</li>
                <li className="list-disc"><strong>Deletion:</strong> Request deletion of your personal information</li>
                <li className="list-disc"><strong>Objection:</strong> Object to processing of your information</li>
                <li className="list-disc"><strong>Restriction:</strong> Request restriction of processing</li>
                <li className="list-disc"><strong>Data Portability:</strong> Receive your data in a portable format</li>
                <li className="list-disc"><strong>Withdraw Consent:</strong> Withdraw previously given consent</li>
              </ul>
              <p style={{ color: "var(--color-text)" }}>
                To exercise these rights, please contact us through our Contact page. We will respond to your request within a reasonable timeframe in accordance with applicable law.
              </p>
            </div>
          </div>

          {/* Data Retention */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                8. Data Retention
              </h2>
              <p style={{ color: "var(--color-text)" }}>
                We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. When we no longer need your information, we will securely delete or anonymize it.
              </p>
            </div>
          </div>

          {/* Children's Privacy */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                9. Children's Privacy
              </h2>
              <p style={{ color: "var(--color-text)" }}>
                Our Service is not intended for individuals under the age of 18. We do not knowingly collect personal information from children under 18. If you are a parent or guardian and believe your child has provided us with personal information, please contact us so we can delete such information.
              </p>
            </div>
          </div>

          {/* International Transfers */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                10. International Data Transfers
              </h2>
              <p style={{ color: "var(--color-text)" }}>
                Your information may be transferred to and maintained on computers located outside of your state, province, country, or other governmental jurisdiction where data protection laws may differ. By using our Service, you consent to the transfer of your information to our facilities and third-party service providers with whom we share it as described in this policy.
              </p>
            </div>
          </div>

          {/* Changes to Policy */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                11. Changes to This Privacy Policy
              </h2>
              <p style={{ color: "var(--color-text)" }}>
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. We encourage you to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                12. Contact Us
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                If you have any questions about this Privacy Policy or our data practices, please contact us:
              </p>
              <ul className="space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Through our Contact page</li>
                <li className="list-disc">Email: privacy@coinsae.com</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Acknowledgment */}
        <div className="mt-12 rounded-lg border-2 p-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)" }}>
          <p className="text-center text-sm" style={{ color: "var(--color-text-secondary)" }}>
            By using coinsae, you acknowledge that you have read and understood this Privacy Policy.
          </p>
        </div>
      </div>
      </main>
    </>
  );
}

