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
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <body className="min-h-screen flex flex-col font-sans selection:bg-foreground selection:text-background scroll-smooth">
        {children}
      </body>
    </html>
  );
}
