import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Metalplanz Engineering.",
};

export default function TermsOfServicePage() {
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
            Terms of Service
          </h1>
          <p style={{ color: "#64748b", fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
            By accessing and using the Metalplanz website, you agree to the following terms
            governing informational content, quotation requests, and intellectual property.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>
                1. Engineering Quotations &amp; Specifications
              </h2>
              <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.75 }}>
                All product capabilities, timelines, and tolerance ranges presented on this site
                are indicative. Final pricing, lead times, and inspection standards are governed
                by formal purchase orders and approved engineering drawings.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>
                2. Intellectual Property
              </h2>
              <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.75 }}>
                All trademarks, brand assets, engineering photography, and simulation visuals
                displayed on this website are the property of Metalplanz Engineering unless
                otherwise stated.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>
                3. Quality &amp; Compliance
              </h2>
              <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.75 }}>
                Metalplanz manufactures components under ISO 9001:2015 quality management
                systems. Specific material certifications, NDT reports, and dimensional
                inspections are issued per contractual scope.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>
                4. Contact
              </h2>
              <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.75 }}>
                For inquiries regarding terms, contracts, or compliance documentation, reach us
                at{" "}
                <a
                  href="mailto:metalplanz@gmail.com"
                  style={{ color: "#e8720a", fontWeight: 600 }}
                >
                  metalplanz@gmail.com
                </a>{" "}
                or via{" "}
                <Link href="/contact" style={{ color: "#e8720a", fontWeight: 600 }}>
                  our Contact page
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
