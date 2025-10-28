import React, { useMemo } from "react";
import { FileText } from "lucide-react";
import SEO from "../../components/SEO/SEO";
import { SITE_NAME, resolveCanonical } from "../../config/seo";

export default function Terms() {
  const structuredData = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: `${SITE_NAME} Terms of Service`,
    url: resolveCanonical("/terms"),
    description: "coinsae terms of use explaining user responsibilities, licensing, and legal agreements for the website.",
  }), []);

  return (
    <>
      <SEO
        title={`${SITE_NAME} Terms of Service`}
        description="Read the coinsae Terms of Service to understand your responsibilities, permitted use, and legal rights."
        canonical="/terms"
        openGraph={{ type: "article" }}
        structuredData={structuredData}
      />
      <main style={{ backgroundColor: "var(--color-background)", minHeight: "calc(100vh - 200px)" }}>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: "var(--color-primary)" }}>
              <FileText className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1
            className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl"
            style={{
              fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif",
              color: "var(--color-text)",
            }}
          >
            Terms of Service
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
                1. Acceptance of Terms
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                Welcome to coinsae. By accessing or using our website, mobile application, or any related services (collectively, the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Service.
              </p>
              <p style={{ color: "var(--color-text)" }}>
                We reserve the right to modify these Terms at any time. We will notify users of any material changes by posting the new Terms on this page and updating the "Last updated" date. Your continued use of the Service after such changes constitutes your acceptance of the modified Terms.
              </p>
            </div>
          </div>

          {/* Use of Service */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                2. Use of Service
              </h2>
              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>2.1 Eligibility</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                You must be at least 18 years old to use this Service. By using the Service, you represent and warrant that you meet this age requirement and have the legal capacity to enter into these Terms.
              </p>
              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>2.2 Account Registration</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                Some features of the Service may require you to create an account. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate, current, and complete. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
              </p>
              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>2.3 Prohibited Activities</h3>
              <p className="mb-2" style={{ color: "var(--color-text)" }}>
                You agree not to:
              </p>
              <ul className="space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Use the Service for any illegal purpose or in violation of any local, state, national, or international law</li>
                <li className="list-disc">Violate or infringe upon the intellectual property rights of others</li>
                <li className="list-disc">Transmit any viruses, malware, or other harmful code</li>
                <li className="list-disc">Attempt to gain unauthorized access to any portion of the Service</li>
                <li className="list-disc">Interfere with or disrupt the Service or servers or networks connected to the Service</li>
                <li className="list-disc">Use automated systems (bots, scrapers) to access the Service without our express written permission</li>
                <li className="list-disc">Impersonate any person or entity or falsely state or misrepresent your affiliation</li>
                <li className="list-disc">Collect or store personal data about other users without their consent</li>
              </ul>
            </div>
          </div>

          {/* Content and Intellectual Property */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                3. Content and Intellectual Property
              </h2>
              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>3.1 Our Content</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                All content on the Service, including but not limited to text, graphics, logos, images, videos, software, and data compilations, is the property of coinsae or its content suppliers and is protected by international copyright, trademark, and other intellectual property laws.
              </p>
              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>3.2 Limited License</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                We grant you a limited, non-exclusive, non-transferable, revocable license to access and use the Service for personal, non-commercial purposes. This license does not include any right to: (a) resell or commercial use of the Service or its contents; (b) modification or derivative use of the Service or its contents; (c) downloading or copying of account information; or (d) use of data mining, robots, or similar data gathering and extraction tools.
              </p>
              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>3.3 User Content</h3>
              <p style={{ color: "var(--color-text)" }}>
                If you submit, post, or share content through the Service (comments, reviews, forum posts, etc.), you grant coinsae a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, adapt, publish, and distribute such content in connection with the Service. You represent that you own or have necessary rights to the content you submit.
              </p>
            </div>
          </div>

          {/* Information Disclaimer */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                4. Information and Advice Disclaimer
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                The information provided through the Service is for informational purposes only and should not be construed as financial, investment, tax, or legal advice. We make no representations or warranties about the accuracy, completeness, or timeliness of the information provided.
              </p>
              <p style={{ color: "var(--color-text)" }}>
                You should consult with qualified professionals before making any investment or financial decisions. Cryptocurrency investments carry substantial risk, and you should only invest what you can afford to lose.
              </p>
            </div>
          </div>

          {/* Third-Party Links */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                5. Third-Party Links and Services
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                The Service may contain links to third-party websites or services that are not owned or controlled by coinsae. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services.
              </p>
              <p style={{ color: "var(--color-text)" }}>
                You acknowledge and agree that coinsae shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods, or services available on or through any such third-party websites or services.
              </p>
            </div>
          </div>

          {/* Limitation of Liability */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                6. Limitation of Liability
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, coinsae AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM:
              </p>
              <ul className="space-y-1 pl-5" style={{ color: "var(--color-text)" }}>
                <li className="list-disc">Your access to or use of or inability to access or use the Service</li>
                <li className="list-disc">Any conduct or content of any third party on the Service</li>
                <li className="list-disc">Any content obtained from the Service</li>
                <li className="list-disc">Unauthorized access, use, or alteration of your transmissions or content</li>
              </ul>
            </div>
          </div>

          {/* Indemnification */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                7. Indemnification
              </h2>
              <p style={{ color: "var(--color-text)" }}>
                You agree to indemnify, defend, and hold harmless coinsae and its officers, directors, employees, contractors, agents, licensors, and suppliers from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees (including reasonable attorneys' fees) arising out of or relating to your violation of these Terms or your use of the Service.
              </p>
            </div>
          </div>

          {/* Termination */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                8. Termination
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                We may terminate or suspend your access to the Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach these Terms.
              </p>
              <p style={{ color: "var(--color-text)" }}>
                Upon termination, your right to use the Service will immediately cease. All provisions of these Terms which by their nature should survive termination shall survive, including ownership provisions, warranty disclaimers, indemnity, and limitations of liability.
              </p>
            </div>
          </div>

          {/* Governing Law */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                9. Governing Law and Dispute Resolution
              </h2>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which coinsae operates, without regard to its conflict of law provisions.
              </p>
              <p style={{ color: "var(--color-text)" }}>
                Any disputes arising out of or relating to these Terms or the Service shall be resolved through binding arbitration, except that either party may seek injunctive or other equitable relief in any court of competent jurisdiction.
              </p>
            </div>
          </div>

          {/* General Provisions */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                10. General Provisions
              </h2>
              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>10.1 Entire Agreement</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                These Terms constitute the entire agreement between you and coinsae regarding the use of the Service and supersede all prior agreements and understandings.
              </p>
              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>10.2 Severability</h3>
              <p className="mb-3" style={{ color: "var(--color-text)" }}>
                If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary so that these Terms will otherwise remain in full force and effect.
              </p>
              <h3 className="mb-2 font-semibold" style={{ color: "var(--color-text)" }}>10.3 Waiver</h3>
              <p style={{ color: "var(--color-text)" }}>
                No waiver of any term of these Terms shall be deemed a further or continuing waiver of such term or any other term, and coinsae's failure to assert any right or provision under these Terms shall not constitute a waiver of such right or provision.
              </p>
            </div>
          </div>

          {/* Contact */}
          <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
            <div className="p-6">
              <h2 className="mb-3 text-xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                11. Contact Information
              </h2>
              <p style={{ color: "var(--color-text)" }}>
                If you have any questions about these Terms, please contact us through our Contact page or email us at legal@coinsae.com.
              </p>
            </div>
          </div>
        </div>

        {/* Acknowledgment */}
        <div className="mt-12 rounded-lg border-2 p-6" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)" }}>
          <p className="text-center text-sm" style={{ color: "var(--color-text-secondary)" }}>
            By using coinsae, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
          </p>
        </div>
      </div>
      </main>
    </>
  );
}

