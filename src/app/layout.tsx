import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { siteConfig } from "@/data/site";
import { absoluteUrl, withBasePath } from "@/lib/utils";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { BackToTop } from "@/components/ui/back-to-top";
import "./globals.css";

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
  preload: true,
});

const bricolage = localFont({
  src: [
    {
      path: "../fonts/BricolageGrotesque-Variable.woff2",
      weight: "200 800",
      style: "normal",
    },
  ],
  variable: "--font-bricolage",
  display: "swap",
  preload: true,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s — Elias Caelum",
  },
  description: siteConfig.description,
  applicationName: "Elias Caelum",
  authors: [{ name: "Elias Caelum", url: siteConfig.url }],
  creator: "Elias Caelum",
  publisher: "Elias Caelum",
  keywords: [
    "design engineer",
    "product designer",
    "creative developer",
    "freelance designer Lisbon",
    "Next.js developer",
    "portfolio",
    "brand design",
    "design systems",
  ],
  category: "design",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.url,
    siteName: "Elias Caelum",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        alt: "Elias Caelum — Design Engineer, Lisbon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/images/og.png"],
    creator: "@eliascaelum",
  },
  icons: {
    icon: [
      { url: withBasePath("/icon.svg"), type: "image/svg+xml" },
      { url: withBasePath("/favicon.ico"), sizes: "any" },
    ],
    apple: [{ url: withBasePath("/apple-icon.png"), sizes: "180x180" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef0ea" },
    { media: "(prefers-color-scheme: dark)", color: "#090c11" },
  ],
};

const personSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": absoluteUrl("/#person"),
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      url: siteConfig.url,
      email: `mailto:${siteConfig.email}`,
      image: absoluteUrl("/images/portrait.jpg"),
      description: siteConfig.longDescription,
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.location.city,
        addressCountry: "PT",
      },
      sameAs: siteConfig.socials.map((social) => social.href),
      knowsAbout: [
        "Product design",
        "Design engineering",
        "Brand identity",
        "Design systems",
        "Next.js",
        "TypeScript",
      ],
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      publisher: { "@id": absoluteUrl("/#person") },
      inLanguage: "en-GB",
    },
    {
      "@type": "ProfessionalService",
      "@id": absoluteUrl("/#studio"),
      name: "Caelum Studio",
      description:
        "Independent design practice offering product design, design engineering, brand identity and creative development.",
      url: siteConfig.url,
      email: siteConfig.email,
      founder: { "@id": absoluteUrl("/#person") },
      areaServed: "Worldwide",
      address: {
        "@type": "PostalAddress",
        addressLocality: siteConfig.location.city,
        addressCountry: "PT",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable} ${bricolage.variable}`}
    >
      <body id="top">
        <Providers>
          <noscript>
            <style>{`[style*="opacity"],[style*="transform"]{opacity:1!important;transform:none!important}`}</style>
          </noscript>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <CustomCursor />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <BackToTop />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
