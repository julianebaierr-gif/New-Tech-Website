import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Open_Sans, Roboto_Mono } from "next/font/google";
import Script from "next/script";
import { siteConfig } from "@/lib/siteConfig";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SchemaJsonLd } from "@/components/SchemaJsonLd";

const sans = Open_Sans({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-sans", display: "swap" });
const mono = Roboto_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-mono", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: `${siteConfig.name}: ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  publisher: siteConfig.name,
  robots: siteConfig.isStaging
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
    title: `${siteConfig.name}: ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.baseUrl,
    images: [{ url: `${siteConfig.baseUrl}/logo.png`, width: 512, height: 512, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary",
    title: `${siteConfig.name}: ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  verification: {
    google: siteConfig.googleSiteVerification,
    other: {
      "msvalidate.01": siteConfig.bingSiteVerification,
      "google-adsense-account": "ca-pub-5220591099681567",
      "ahrefs-site-verification": "7a7c014725cbc4652c5262252e63ffe84624482592b22a1a69924574b846241a",
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const siteSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.baseUrl}/#organization`,
        name: siteConfig.name,
        url: siteConfig.baseUrl,
        logo: { "@type": "ImageObject", url: `${siteConfig.baseUrl}/logo.png`, width: 512, height: 512 },
        description: siteConfig.description,
        email: siteConfig.contactEmail,
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.baseUrl}/#website`,
        url: siteConfig.baseUrl,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.baseUrl}/#organization` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <head>
        <link rel="alternate" type="application/rss+xml" title="TechOps Wire" href="/feed.xml" />
        <SchemaJsonLd schema={siteSchema} />
      </head>
      <body className="min-h-screen flex flex-col bg-page text-ink font-sans text-[16px]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Analytics load after the page is idle so they do not block the first interaction. */}
        <Script src="https://analytics.ahrefs.com/analytics.js" data-key="GWNiuxLBr7VCqm7S2X7EKQ" strategy="lazyOnload" />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-GT76342JK2" strategy="lazyOnload" />
        <Script id="ga4-init" strategy="lazyOnload">
          {"window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-GT76342JK2');"}
        </Script>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5220591099681567"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
