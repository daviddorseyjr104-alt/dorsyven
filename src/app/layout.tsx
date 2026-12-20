import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Spotlight } from "@/components/ui/Spotlight";
import { JsonLd, organizationLd } from "@/lib/seo";

// Display faces use font-display: optional. Measured on this site (Lighthouse, devtools
// throttling, mobile): LCP 2.7 s with "swap" vs 1.6 s with "optional", because a late
// swap re-renders the hero headline. Fast and repeat visits still get the brand fonts.
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "optional" });
// Mono labels use "optional" too: with "swap", the late swap re-wrapped the labels and shifted
// the content below them (Lighthouse CLS 0.107 on /industries/industrial-robotics, slow 4G).
const geistMono = Geist_Mono({ subsets: ["latin"], weight: "400", variable: "--font-geist-mono", display: "optional" });
// Only the italic cut is used (editorial accents).
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-instrument", display: "optional" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.legalName} | ${site.tagline}`, template: `%s | ${site.legalName}` },
  description: site.description,
  applicationName: site.legalName,
  openGraph: { siteName: site.legalName, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0A0F1F", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`} suppressHydrationWarning>
      <body>
        {/* Marks JS availability so reveal animations never hide content without JS. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <Spotlight />
        <JsonLd data={organizationLd()} />
      </body>
    </html>
  );
}
