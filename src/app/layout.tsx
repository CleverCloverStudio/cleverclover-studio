import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Self-hosted fonts: no network fetch at build time, so builds can't fail on
// Google Fonts. The files in ./fonts are the exact Latin-subset variable
// woff2 files next/font/google used to download (same bytes), so rendering is
// unchanged. Each file covers the whole weight range below; the site's text
// uses no characters outside the Latin subset. Fallbacks are the metric-matched
// faces declared at the top of globals.css. See docs/PROJECT_BIBLE.md §6.

const playfair = localFont({
  variable: "--font-playfair",
  src: [
    { path: "./fonts/playfair-display-latin.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-display-italic-latin.woff2", weight: "400 900", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Playfair Display Fallback"],
});

const dmSans = localFont({
  variable: "--font-dm-sans",
  src: [{ path: "./fonts/dm-sans-latin.woff2", weight: "300 700", style: "normal" }],
  display: "swap",
  adjustFontFallback: false,
  fallback: ["DM Sans Fallback"],
});

const jetbrainsMono = localFont({
  variable: "--font-mono",
  src: [{ path: "./fonts/jetbrains-mono-latin.woff2", weight: "400 700", style: "normal" }],
  display: "swap",
  adjustFontFallback: false,
  fallback: ["JetBrains Mono Fallback"],
});

const OG_IMAGE = { url: "https://www.cleverclover.studio/images/og-image.png", width: 1200, height: 630, alt: "Clever Clover Studio" };

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cleverclover.studio"),
  title: {
    default: "Clever Clover Studio — Creative Production in Phoenix, AZ",
    template: "%s | Clever Clover Studio",
  },
  description:
    "A full-service creative production studio based in Phoenix, Arizona. Video production, audio production, music, and website design — everything we create makes people feel something.",
  keywords: [
    "creative production studio",
    "video production Phoenix",
    "audio production",
    "custom songs",
    "website design",
    "Phoenix Arizona",
  ],
  openGraph: {
    title: "Clever Clover Studio — Creative Production in Phoenix, AZ",
    description:
      "A full-service creative production studio based in Phoenix, Arizona. Video production, audio production, music, and website design — everything we create makes people feel something.",
    url: "/",
    siteName: "Clever Clover Studio",
    images: [OG_IMAGE],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Clever Clover Studio — Creative Production in Phoenix, AZ",
    description:
      "A full-service creative production studio based in Phoenix, Arizona. Video production, audio production, music, and website design — everything we create makes people feel something.",
    images: ["https://www.cleverclover.studio/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-dark text-cream">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
