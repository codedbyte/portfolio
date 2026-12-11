import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { siteConfig } from "@/content/site";
import { BackToTop } from "@/components/back-to-top";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  weight: ["500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.role} in ${siteConfig.city}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.studio,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.studio,
  keywords: [
    ...siteConfig.searchTerms,
    "hire a backend developer",
    "hire an AI engineer",
    "software developer for hire Kenya",
    "Python engineer Nairobi",
    "API developer for hire",
    "software development consultant Nairobi",
  ],
  category: "technology",
  alternates: {
    canonical: "/",
  },
  other: {
    "geo.region": "KE",
    "geo.placename": "Nairobi",
    "geo.position": "-1.2921;36.8219",
    ICBM: "-1.2921, 36.8219",
  },
  openGraph: {
    type: "profile",
    firstName: siteConfig.firstName,
    lastName: siteConfig.lastName,
    title: `${siteConfig.name} | ${siteConfig.role}`,
    description: siteConfig.shortDescription,
    url: "/",
    siteName: siteConfig.studio,
    locale: "en_KE",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.role}`,
    description: siteConfig.shortDescription,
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
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-KE"
      className={`${inter.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink text-bone">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <BackToTop />
        <div
          aria-hidden="true"
          className="grain pointer-events-none fixed inset-0 z-[100] opacity-[0.035]"
        />
      </body>
    </html>
  );
}
