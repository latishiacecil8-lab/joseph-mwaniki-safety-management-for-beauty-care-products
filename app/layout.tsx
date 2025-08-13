import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Source_Sans_3 } from "next/font/google"
import "./globals.css"
import { AdminAuthProvider } from "@/hooks/use-admin-auth"
import { ErrorBoundary } from "@/components/error-boundary"

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
})

export const metadata: Metadata = {
  title: "BeautySafe - Beauty Care Safety Assessment",
  description:
    "Empower your beauty routine with personalized safety insights. Take our expert-designed assessment to get tailored recommendations for safer beauty practices.",
  keywords: ["beauty safety", "skincare assessment", "cosmetics safety", "beauty quiz", "skin health"],
  authors: [{ name: "BeautySafe Team" }],
  creator: "BeautySafe",
  publisher: "BeautySafe",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://beautysafe.app",
    title: "BeautySafe - Beauty Care Safety Assessment",
    description: "Get personalized beauty safety recommendations with our expert-designed assessment",
    siteName: "BeautySafe",
  },
  twitter: {
    card: "summary_large_image",
    title: "BeautySafe - Beauty Care Safety Assessment",
    description: "Get personalized beauty safety recommendations with our expert-designed assessment",
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#2563eb",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable} antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#2563eb" />
      </head>
      <body>
        <ErrorBoundary>
          <AdminAuthProvider>{children}</AdminAuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
