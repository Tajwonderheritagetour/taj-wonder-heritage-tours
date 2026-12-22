import type { Metadata } from "next";
import "./globals.css";

import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";
import OrganizationSchema from "@/components/seo/OrganizationSchema";

export const metadata: Metadata = {
title: {
    default:
      "Taj Wonder Heritage Tours | Private Taj Mahal & India Tours",
    template: "%s | Taj Wonder Heritage Tours",
  },

  description:
    "Official site of Taj Wonder Heritage Tours. Book private Taj Mahal, Golden Triangle & Rajasthan tours with AC car, local guides & custom itineraries.",
 
    keywords: [
    "Taj Mahal Tour",
    "Golden Triangle Tour",
    "India Private Tours",
    "Agra Tour",
    "Delhi Agra Jaipur Tour",
    "Luxury India Tours",
    "Same Day Taj Mahal Tour",
    "Rajasthan Tour",
    "Private Driver India",
    "Taj Wonder Heritage Tours",
  ],

  authors: [
    {
      name: "Taj Wonder Heritage Tours",
    },
  ],

  creator: "Taj Wonder Heritage Tours",

  publisher: "Taj Wonder Heritage Tours",

  metadataBase: new URL("https://www.tajwonderheritagetours.com"),

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "Taj Wonder Heritage Tours",

    description:
      "Luxury Private India Tours | Taj Mahal | Golden Triangle | Rajasthan | Same Day Tours",

    url: "https://www.tajwonderheritagetours.com",

    siteName: "Taj Wonder Heritage Tours",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Taj Wonder Heritage Tours",
      },
    ],

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Taj Wonder Heritage Tours",

    description:
      "Luxury Private India Tours | Taj Mahal | Golden Triangle | Rajasthan",

    images: ["/images/og-image.jpg"],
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
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <GoogleAnalytics />

        <OrganizationSchema />

        <Navbar />

        <main>{children}</main>

        <BackToTop />

        <WhatsAppButton />

        <Footer />
      </body>
    </html>
  );
}