import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
