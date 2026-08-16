import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { portfolioData } from '@/data/portfolio';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: {
    default: `${portfolioData.personalInfo.name} | ${portfolioData.personalInfo.role}`,
    template: `%s | ${portfolioData.personalInfo.name}`,
  },
  description: `Portfolio of ${portfolioData.personalInfo.name}, a ${portfolioData.personalInfo.role} focusing on ${portfolioData.personalInfo.primaryFocus}.`,
  authors: [{ name: portfolioData.personalInfo.name }],
  creator: portfolioData.personalInfo.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://placeholder-domain.com',
    title: `${portfolioData.personalInfo.name} | ${portfolioData.personalInfo.role}`,
    description: `Portfolio of ${portfolioData.personalInfo.name}, a ${portfolioData.personalInfo.role}.`,
    siteName: portfolioData.personalInfo.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${portfolioData.personalInfo.name} | ${portfolioData.personalInfo.role}`,
    description: `Portfolio of ${portfolioData.personalInfo.name}, a ${portfolioData.personalInfo.role}.`,
  },
  alternates: {
    canonical: 'https://placeholder-domain.com',
  },
  icons: {
    icon: [
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
      {
        url: "/favicon-96x96.png",
        type: "image/png",
        sizes: "96x96",
      },
      {
        url: "/favicon.ico",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <body className="min-h-screen flex flex-col font-sans selection:bg-foreground selection:text-background">
        {children}
      </body>
    </html>
  );
}
