import React from "react"
import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'

import './globals.css'

const _cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
})
const _inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Eva Gibeau | Life Coach',
  description:
    'Eva Gibeau is a certified life coach helping ambitious individuals create clarity, confidence, and lasting transformation.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
