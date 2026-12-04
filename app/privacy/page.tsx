import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Metalplanz Engineering.",
};

export default function PrivacyPolicyPage() {
  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#ffffff", paddingTop: 100 }}>
      <section style={{ padding: "60px 24px 100px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <span className="section-tag">Legal</span>
          <h1
            style={{
              fontSize: "clamp(34px, 5vw, 52px)",
              fontWeight: 800,
              color: "#0f172a",
              marginBottom: 24,
              letterSpacing: "-0.02em",
            }}
          >
            Privacy Policy
          </h1>
          <p style={{ color: "#64748b", fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
            Metalplanz Engineering (&ldquo;Metalplanz&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;)
            respects your privacy and is committed to protecting the business and personal
            information you share with us when requesting engineering quotations, submitting
            technical briefs, or browsing our website.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>
                1. Information We Collect
              </h2>
              <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.75 }}>
                When you contact us through our Project Briefing Form or via email, we may
                collect your name, corporate email address, company name, project category,
                and technical specifications or CAD requirements necessary to evaluate your
                inquiry.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>
                2. How We Use Information
              </h2>
              <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.75 }}>
                Information provided is used strictly to prepare engineering feasibility reviews,
                manufacturing quotations, quality assurance documentation, and logistics
                coordination. We do not sell or rent client contact or technical data to third
                parties.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>
                3. Confidentiality &amp; Technical Drawings
              </h2>
              <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.75 }}>
                All customer drawings, 3D CAD models, tolerances, and material specifications
                shared with Metalplanz are treated as confidential engineering data and handled
                under strict NDA protocols where applicable.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>
                4. Contact Information
              </h2>
              <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.75 }}>
                For questions regarding this Privacy Policy or data handling at our Hosur
                manufacturing hub, please contact{" "}
                <a
                  href="mailto:metalplanz@gmail.com"
                  style={{ color: "#e8720a", fontWeight: 600 }}
                >
                  metalplanz@gmail.com
                </a>{" "}
                or visit our{" "}
                <Link href="/contact" style={{ color: "#e8720a", fontWeight: 600 }}>
                  Contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
