import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { SITE } from "@/lib/site";
import Script from "next/script";
import "./globals.css";

const body = Inter({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-body" });
const display = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], display: "swap", preload: false, variable: "--font-display" });

export const metadata: Metadata = {
  // the host only: Next adds the sub-folder to the share images itself, so page addresses are written in full
  metadataBase: new URL(new URL(SITE.url).origin),
  title: { default: `${SITE.name}: websites and apps`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    title: `${SITE.name}: websites and apps`,
    description: SITE.description,
    type: "website",
    siteName: SITE.name,
  },
  twitter: { card: "summary_large_image", title: `${SITE.name}: websites and apps`, description: SITE.description },
};

export const viewport: Viewport = {
  themeColor: "#11110f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: SITE.name, url: SITE.url, email: SITE.email, description: SITE.description }) }} />
        {SITE.gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.gaId}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
