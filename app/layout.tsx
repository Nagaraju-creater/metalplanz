import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MobileNavProvider } from "@/components/MobileNavContext";
import StickyActionBar from "@/components/StickyActionBar";
import { offices, PRIMARY_OFFICE } from "@/data/offices";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: PRIMARY_OFFICE.company,
  url: "https://metalplanz.com",
  logo: "https://metalplanz.com/logo-v2.png",
  email: PRIMARY_OFFICE.email,
  telephone: PRIMARY_OFFICE.phone,
  department: offices.map((office) => ({
    "@type": "LocalBusiness",
    name: office.company,
    email: office.email,
    telephone: office.phone,
    address: {
      "@type": "PostalAddress",
      ...(office.schemaAddress.streetAddress
        ? { streetAddress: office.schemaAddress.streetAddress }
        : {}),
      addressLocality: office.schemaAddress.addressLocality,
      ...(office.schemaAddress.addressRegion
        ? { addressRegion: office.schemaAddress.addressRegion }
        : {}),
      ...(office.schemaAddress.postalCode
        ? { postalCode: office.schemaAddress.postalCode }
        : {}),
      addressCountry: office.schemaAddress.addressCountry,
    },
  })),
};

export const metadata: Metadata = {
  title: {
    default: "Metalplanz - Engineering Strength. Delivering Precision.",
    template: "%s | Metalplanz",
  },
  description:
    "Metalplanz is a premium industrial engineering company specializing in precision metal fabrication, structural components, and advanced manufacturing solutions.",
  keywords: [
    "metal fabrication",
    "precision engineering",
    "industrial manufacturing",
    "structural steel",
    "Metalplanz",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://metalplanz.com",
    siteName: "Metalplanz",
    title: "Metalplanz - Engineering Strength. Delivering Precision.",
    description:
      "Premium industrial engineering and precision metal fabrication solutions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Metalplanz - Engineering Strength. Delivering Precision.",
    description:
      "Premium industrial engineering and precision metal fabrication solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
        />
        <link
          rel="preload"
          as="image"
          href="/videos/hero-1-process-poster.webp"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <MobileNavProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <StickyActionBar />
        </MobileNavProvider>
      </body>
    </html>
  );
}
