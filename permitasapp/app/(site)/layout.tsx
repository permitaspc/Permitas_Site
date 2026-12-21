import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// 1. Import the Reader API and Components
import { reader } from "@/app/lib/keystatic";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import LoadingScreen from "@/components/global/LoadingScreen";
import JsonLd from "@/components/seo/JsonLd";
import {
  SITE_URL,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  buildOrganizationJsonLd,
} from "@/app/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Permitas",
    default: DEFAULT_TITLE,
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Permitas",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: "/images/brand/logo.png", alt: "Permitas" }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/images/brand/logo.png"],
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
  verification: {
    google: "4U0dsXzlxz3WRDyn49Zjnw0ffbyVw9iY43Y53n5sqbc",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // 2. Fetch Global Settings from CMS
  // This runs on the server at build time (or request time depending on config)
  const settings = await reader.singletons.settings.read();

  return (
    <html lang="en">
      <head>
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs.txt"
          href="/llms.txt"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs Full Knowledge Base"
          href="/llms-full.txt"
        />
      </head>
      <body
        suppressHydrationWarning={true}
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <JsonLd data={buildOrganizationJsonLd(settings)} />
        <SmoothScroll>
          {/* 3. Pass CMS data to Header */}
          <Header
            siteTitle={settings?.siteTitle || undefined}
            logo={settings?.logo || undefined}
            navItems={settings?.navigation || undefined}
          />

          {/* Main Content Area - Grows to fill space */}
          <main className="flex-grow">{children}</main>

          {/* 4. Pass CMS data to Footer */}
          <Footer
            contactEmail={settings?.contactEmail || undefined}
            contactPhone={settings?.contactPhone || undefined}
            socialInstagram={settings?.socialInstagram || undefined}
            socialFacebook={settings?.socialFacebook || undefined}
            whatsappNumber={settings?.whatsappNumber || undefined}
            footerText={settings?.footerText || undefined}
            siteTitle={settings?.siteTitle || undefined}
            designedByText={settings?.designedByText || undefined}
            designedByLink={settings?.designedByLink || undefined}
          />
        </SmoothScroll>
        <LoadingScreen logo={settings?.logo || undefined} />
      </body>
    </html>
  );
}
