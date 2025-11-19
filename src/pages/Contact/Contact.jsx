import React, { useMemo, useState } from "react";
import { Mail, MessageSquare, Phone, MapPin, Send } from "lucide-react";
import SEO from "../../components/SEO/SEO";
import { SITE_NAME, resolveCanonical } from "../../config/seo";
import { submitContactForm } from "../../../api/client";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setFormStatus({
        type: "error",
        message: "Please fill in all required fields.",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    // Submit form to backend API
    setIsSubmitting(true);
    setFormStatus({ type: "", message: "" });

    try {
      const response = await submitContactForm(formData);

      setFormStatus({
        type: "success",
        message: "Thank you for contacting us! We'll get back to you within 24-48 hours.",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      // Clear success message after 5 seconds
      setTimeout(() => {
        setFormStatus({ type: "", message: "" });
      }, 5000);
    } catch (error) {
      console.error("Error submitting contact form:", error);
      setFormStatus({
        type: "error",
        message: "Failed to send your message. Please try again later or email us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const structuredData = useMemo(() => ({
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `${SITE_NAME} Contact`,
    url: resolveCanonical("/contact"),
    description: "Get in touch with coinsae's editorial, partnerships, and support teams.",
  }), []);

  return (
    <>
      <SEO
        title={`Contact ${SITE_NAME}`}
        description="Contact coinsae for press inquiries, advertising opportunities, partnership proposals, or reader support."
        canonical="/contact"
        openGraph={{ type: "website" }}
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
            Contact Us
          </h1>
          <p className="mx-auto max-w-2xl text-lg" style={{ color: "var(--color-text-secondary)" }}>
            Have questions, feedback, or partnership inquiries? We'd love to hear from you.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Contact Information */}
          <div className="space-y-6 lg:col-span-1">
            {/* Email */}
            <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <div className="p-6">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 text-lg font-semibold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Email Us
                </h3>
                <p className="mb-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                  For general inquiries
                </p>
                <a href="mailto:contact@coinsae.com" className="text-sm hover:underline" style={{ color: "var(--color-primary)" }}>
                  contact@coinsae.com
                </a>
              </div>
            </div>

            {/* Editorial */}
            <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <div className="p-6">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <MessageSquare className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 text-lg font-semibold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Editorial Team
                </h3>
                <p className="mb-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                  News tips and corrections
                </p>
                <a href="mailto:editorial@coinsae.com" className="text-sm hover:underline" style={{ color: "var(--color-primary)" }}>
                  editorial@coinsae.com
                </a>
              </div>
            </div>

            {/* Business */}
            <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <div className="p-6">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 text-lg font-semibold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Business Inquiries
                </h3>
                <p className="mb-2 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                  Partnerships and advertising
                </p>
                <a href="mailto:business@coinsae.com" className="text-sm hover:underline" style={{ color: "var(--color-primary)" }}>
                  business@coinsae.com
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <div className="p-6">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg" style={{ backgroundColor: "var(--color-primary)" }}>
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-2 text-lg font-semibold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Headquarters
                </h3>
                <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>
                  Remote-first company
                  <br />
                  Serving users worldwide
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <div className="p-8">
                <h2 className="mb-6 text-2xl font-bold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Send Us a Message
                </h2>

                {/* Status Message */}
                {formStatus.message && (
                  <div
                    className={`mb-6 rounded-lg border p-4 ${
                      formStatus.type === "success"
                        ? "border-[#2E7D32] bg-[#E8F5E9]"
                        : "border-[#C62828] bg-[#FDECEA]"
                    }`}
                  >
                    <p
                      className="text-sm"
                      style={{
                        color: formStatus.type === "success" ? "#2E7D32" : "#C62828",
                      }}
                    >
                      {formStatus.message}
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium" style={{ color: "var(--color-text)" }}>
                      Full Name <span style={{ color: "#C62828" }}>*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2"
                      style={{
                        borderColor: "var(--color-border)",
                        backgroundColor: "var(--color-background)",
                        color: "var(--color-text)",
                      }}
                      placeholder="John Doe"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium" style={{ color: "var(--color-text)" }}>
                      Email Address <span style={{ color: "#C62828" }}>*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2"
                      style={{
                        borderColor: "var(--color-border)",
                        backgroundColor: "var(--color-background)",
                        color: "var(--color-text)",
                      }}
                      placeholder="john@example.com"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="mb-2 block text-sm font-medium" style={{ color: "var(--color-text)" }}>
                      Subject <span style={{ color: "#C62828" }}>*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2"
                      style={{
                        borderColor: "var(--color-border)",
                        backgroundColor: "var(--color-background)",
                        color: "var(--color-text)",
                      }}
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="editorial">Editorial / News Tips</option>
                      <option value="technical">Technical Support</option>
                      <option value="partnership">Partnership Opportunity</option>
                      <option value="advertising">Advertising</option>
                      <option value="feedback">Feedback / Suggestion</option>
                      <option value="correction">Report Error / Correction</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium" style={{ color: "var(--color-text)" }}>
                      Message <span style={{ color: "#C62828" }}>*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2"
                      style={{
                        borderColor: "var(--color-border)",
                        backgroundColor: "var(--color-background)",
                        color: "var(--color-text)",
                      }}
                      placeholder="Tell us more about your inquiry..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-6 py-3 font-semibold text-white transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                    style={{ backgroundColor: "var(--color-primary)" }}
                  >
                    <Send className="h-5 w-5" />
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </form>

                <p className="mt-6 text-center text-xs" style={{ color: "var(--color-text-secondary)" }}>
                  We typically respond within 24-48 hours during business days. For urgent matters, please email us directly at the appropriate address above.
                </p>
              </div>
            </div>

            {/* FAQ Quick Links */}
            <div className="mt-6 overflow-hidden rounded-xl border shadow-sm" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card)" }}>
              <div className="p-6">
                <h3 className="mb-4 text-lg font-semibold" style={{ fontFamily: "'Space Grotesk','Inter',system-ui,sans-serif", color: "var(--color-text)" }}>
                  Before You Contact Us
                </h3>
                <p className="mb-3 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                  You may find answers to common questions in our resources:
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="/disclaimer"
                    className="cursor-pointer rounded-md border px-3 py-1.5 text-sm transition-colors hover:bg-opacity-80"
                    style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}
                  >
                    Disclaimer
                  </a>
                  <a
                    href="/privacy"
                    className="cursor-pointer rounded-md border px-3 py-1.5 text-sm transition-colors hover:bg-opacity-80"
                    style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}
                  >
                    Privacy Policy
                  </a>
                  <a
                    href="/terms"
                    className="cursor-pointer rounded-md border px-3 py-1.5 text-sm transition-colors hover:bg-opacity-80"
                    style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}
                  >
                    Terms of Service
                  </a>
                  <a
                    href="/editorial"
                    className="cursor-pointer rounded-md border px-3 py-1.5 text-sm transition-colors hover:bg-opacity-80"
                    style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-card-alt)", color: "var(--color-text)" }}
                  >
                    Editorial Policy
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </main>
    </>
  );
}

