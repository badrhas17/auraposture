import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "AuraPosture privacy policy and cookie disclosures covering GDPR, CCPA, Google Analytics 4, Google AdSense, Google Gemini API, and Cloud Firestore.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <h1 className="font-serif text-4xl font-medium text-charcoal sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-warm-gray">
        Last updated: December 2026
      </p>

      <div className="prose prose-auraposture mt-8 max-w-none">
        <p>
          This Privacy Policy explains how <strong>{SITE_CONFIG.name}</strong>{" "}
          ({SITE_CONFIG.url}) collects, uses, and protects your information in
          accordance with applicable privacy regulations (including GDPR and
          CCPA) and Google publisher policies.
        </p>

        <h2>1. Information We Collect &amp; How We Use It</h2>
        <ul>
          <li>
            <strong>Newsletter subscription:</strong> when you voluntarily
            subscribe, we store your email address to send our weekly ergonomics
            and posture guides. You may unsubscribe at any time via a single
            click.
          </li>
          <li>
            <strong>Posture Check tool:</strong> your responses to the 5
            ergonomic questions (daily sitting hours, general tension areas,
            workstation setup, activity level, and timing) are sent securely
            server-side to the Google Gemini API solely to generate your
            personalized stretching routine. No personally identifiable data
            (such as your name or email) is required for this tool.
          </li>
          <li>
            <strong>Analytics:</strong> subject to your consent preferences, we
            may use Google Analytics 4 (GA4) and Google Tag Manager to measure
            aggregated traffic and improve editorial quality.
          </li>
        </ul>

        <h2>2. Advertising &amp; Google AdSense Cookies</h2>
        <p>
          AuraPosture may display advertisements through{" "}
          <strong>Google AdSense</strong> to help keep our guides and tools
          free to access.
        </p>
        <ul>
          <li>
            Third-party vendors, including <strong>Google</strong>, use cookies
            to serve ads based on a user&apos;s prior visits to this website or
            other websites across the Internet.
          </li>
          <li>
            Google&apos;s use of advertising cookies enables it and its partners
            to serve relevant ads based on visits to this site and/or other
            sites on the web.
          </li>
          <li>
            You may opt out of personalized advertising at any time by visiting{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google Ads Settings
            </a>{" "}
            or{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.aboutads.info
            </a>
            .
          </li>
          <li>
            To learn more about how Google uses data when you visit partner
            sites, please read{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
            >
              How Google uses information from sites or apps that use our
              services
            </a>
            .
          </li>
        </ul>

        <h2>3. Data Retention &amp; Security</h2>
        <p>
          Newsletter email addresses are retained only while your subscription
          remains active and deleted within 30 days of unsubscribing. This site
          is served over HTTPS on <strong>Vercel</strong>, and where database
          persistence is enabled, data is stored securely in{" "}
          <strong>Google Cloud Firestore</strong> with server-only access rules.
        </p>

        <h2>4. Your Privacy Rights</h2>
        <p>
          Depending on your location, you have the right to request access to,
          correction of, or deletion of your personal data, or to object to its
          processing. To exercise any of these rights, contact us at{" "}
          <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>.
        </p>
      </div>
    </div>
  );
}
