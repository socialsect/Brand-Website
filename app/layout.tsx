import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const body = Inter({ subsets: ["latin"], display: "swap", variable: "--font-body" });
const display = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], display: "swap", variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: hospital websites and patient apps`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    title: `${SITE.name}: hospital websites and patient apps`,
    description: SITE.description,
    type: "website",
    siteName: SITE.name,
  },
  twitter: { card: "summary_large_image", title: `${SITE.name}: hospital websites and patient apps`, description: SITE.description },
};

export const viewport: Viewport = {
  themeColor: "#f9f9fb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
