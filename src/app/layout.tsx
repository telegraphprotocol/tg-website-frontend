import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { Providers } from "@/components/providers";
import { GoogleAnalytics } from "@/components/google-analytics";
import { XPixel } from "@/components/x-pixel";

// Self-hosted Roboto Mono (latin, variable 100-700): the next/font/google loader fails on
// Google's new extensionless font URLs in Next 16.1.6
const robotoMono = localFont({
  src: "./fonts/RobotoMono-latin.woff2",
  variable: "--font-roboto-mono",
  weight: "100 700",
  style: "normal",
  display: "swap",
});

// Runs before first paint on themed pages so the saved theme's background shows
// immediately; RedesignThemeProvider clears the attribute once it has applied the theme.
const PRE_THEME_SCRIPT = `try{if(["/","/whitepaper"].indexOf(location.pathname)>-1){var t=localStorage.getItem("tg-redesign-theme");document.documentElement.setAttribute("data-tg-pre-theme",t==="dark"?"dark":"light")}}catch(e){}`;

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://telegraphprotocol.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default:
      "Telegraph - The marketplace where the world's intelligence competes for every task.",
    template: "%s | Telegraph Protocol",
  },
  description:
    "One integration gives agents, applications and enterprises access to an ever-evolving marketplace of specialist intelligence, continuously evaluated and ranked by task.",
  keywords: [
    "AI inference",
    "AI marketplace",
    "Telegraph Protocol",
  ],
  authors: [{ name: "Telegraph Protocol" }],
  creator: "Telegraph Protocol",
  publisher: "Telegraph Protocol",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: "Telegraph Protocol",
    title: "Telegraph - The marketplace where the world's intelligence competes for every task.",
    description:
      "The marketplace where the world's intelligence competes for every task.",
    images: [
      {
        url: `${baseUrl}/telegraph-social-card.jpg`,
        width: 1200,
        height: 630,
        alt: "Telegraph Protocol",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Telegraph - The marketplace where the world's intelligence competes for every task.",
    description:
      "The marketplace where the world's intelligence competes for every task.",
    images: [`${baseUrl}/telegraph-social-card.jpg`],
    creator: "@telegraphprotocol",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: baseUrl,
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
      className="dark"
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRE_THEME_SCRIPT }} />
      </head>
      <body
        className={`${robotoMono.variable} font-mono antialiased bg-black text-foreground`}
      >
        <GoogleAnalytics />
        <XPixel />
        <Script
          src="https://analytics.telegraphprotocol.com/script.js"
          data-website-id="c01400e5-86ca-4233-b06e-19da570e8b97"
          strategy="afterInteractive"
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
