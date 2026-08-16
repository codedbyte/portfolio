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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://derickrono.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Derick Rono — Full-Stack Developer & Software Engineering Student',
  description: 'I\'m Derick Rono, a Software Engineering student and full-stack developer focused on backend engineering, building scalable web applications and digital products.',
  authors: [{ name: portfolioData.personalInfo.name }],
  creator: portfolioData.personalInfo.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title: 'Derick Rono — Full-Stack Developer & Software Engineering Student',
    description: 'I\'m Derick Rono, a Software Engineering student and full-stack developer focused on backend engineering, building scalable web applications and digital products.',
    siteName: 'codedbyte',
    images: [
      {
        url: '/images/developer.jpg',
        width: 1200,
        height: 630,
        alt: 'Derick Rono — Software Engineering Student',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@codedbyte',
    creator: '@codedbyte',
    title: 'Derick Rono — Full-Stack Developer & Software Engineering Student',
    description: 'I\'m Derick Rono, a Software Engineering student and full-stack developer focused on backend engineering, building scalable web applications and digital products.',
    images: ['/images/developer.jpg'],
  },
  alternates: {
    canonical: siteUrl,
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Derick Rono",
    url: siteUrl,
    image: `${siteUrl}/images/developer.jpg`,
    jobTitle: "Software Engineering Student & Full-Stack Developer",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Multimedia University of Kenya"
    },
    sameAs: [
      portfolioData.contact.socials.github,
      portfolioData.contact.socials.linkedin,
      portfolioData.contact.socials.x,
      portfolioData.contact.socials.instagram,
      portfolioData.contact.socials.leetcode,
      portfolioData.contact.pullstack
    ]
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <body className="min-h-screen flex flex-col font-sans selection:bg-foreground selection:text-background">
        <noscript>
          <style>{`
            .reveal-element {
              opacity: 1 !important;
              transform: none !important;
            }
          `}</style>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
