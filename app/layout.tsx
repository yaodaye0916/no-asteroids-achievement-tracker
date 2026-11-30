import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.noasteroids.space";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "No Asteroids Achievements Guide & Tracker – All 65",
    template: "%s | No Asteroids Tracker",
  },
  description:
    "Browse all 65 Steam achievements, find hidden achievement and Second Wind unlock tips, compare late-game tools, and track progress locally.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "No Asteroids Achievement Tracker",
    title: "No Asteroids Achievements Guide & Tracker – All 65",
    description: "Browse all 65 Steam achievements, find focused unlock guides, compare late-game tools, and track progress locally.",
  },
  twitter: {
    card: "summary_large_image",
    title: "No Asteroids Achievements Guide & Tracker – All 65",
    description: "Browse achievement guides and keep your No Asteroids progress in your browser.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html lang="en">
      <body>
        {gtmId ? (
          <>
            <Script id="gtm-data-layer" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                window.dataLayer.push({
                  'gtm.start': new Date().getTime(),
                  event: 'gtm.js'
                });
              `}
            </Script>
            <Script
              id="gtm-loader"
              src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`}
              strategy="afterInteractive"
            />
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${encodeURIComponent(gtmId)}`}
                height="0"
                width="0"
                style={{ display: "none", visibility: "hidden" }}
                title="Google Tag Manager"
              />
            </noscript>
          </>
        ) : null}
        <div className="site-shell">
          <header className="site-header">
            <Link className="brand" href="/" aria-label="No Asteroids Achievement Tracker home">
              <span className="brand-mark" aria-hidden="true">NA</span>
              <span>
                <strong>No Asteroids</strong>
                <small>Achievement Tracker</small>
              </span>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/">Tracker</Link>
              <Link href="/about">About</Link>
            </nav>
          </header>
          {children}
          <footer className="site-footer">
            <div>
              <strong>No Asteroids Achievement Tracker</strong>
              <p>An independent, browser-local checklist for Steam players.</p>
            </div>
            <nav aria-label="Footer navigation">
              <Link href="/about">About</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/disclaimer">Disclaimer</Link>
            </nav>
          </footer>
        </div>
      </body>
    </html>
  );
}
