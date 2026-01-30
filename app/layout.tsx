import React from "react"
import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: 'Kikillo Consulting | Strategic Business Solutions',
  description: 'Transform your business with expert consulting services. Strategy, operations, and digital transformation solutions tailored to your success.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/kikillo.png', type: 'image/png', sizes: 'any' },
    ],
    apple: '/kikillo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${dmSans.variable} ${syne.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
