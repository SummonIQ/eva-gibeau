import React from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";

import "./globals.css";

const _cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
const _inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.evagibeau.com'),
  title: {
    default: 'Eva Gibeau — Clarity, Confidence & Lasting Transformation',
    template: '%s | Eva Gibeau',
  },
  description:
    'Eva Gibeau helps ambitious individuals create clarity, confidence, and lasting transformation.',
  keywords: [
    'life coach',
    'personal transformation',
    'confidence coaching',
    'clarity coaching',
    'personal development',
    'Eva Gibeau',
    'mindset coach',
    'growth coaching',
    'self improvement',
    'transformation coach',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.evagibeau.com',
    siteName: 'Eva Gibeau',
    title: 'Eva Gibeau — Clarity, Confidence & Lasting Transformation',
    description:
      'Eva Gibeau helps ambitious individuals create clarity, confidence, and lasting transformation.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eva Gibeau — Clarity, Confidence & Lasting Transformation',
    description:
      'Eva Gibeau helps ambitious individuals create clarity, confidence, and lasting transformation.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
