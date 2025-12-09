import type React from "react"
import type { Metadata, Viewport } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Centerpoint Studio | Web Development Agency",
  description:
    "Premium digital marketing, branding, and web development services. Transform your business with our expert team.",
  keywords: "digital marketing, branding, web development, design, creative agency",
  authors: [{ name: "Centerpoint Studio" }],
  creator: "Centerpoint Studio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://centerpointstudio.com",
    title: "Centerpoint Studio | Web Development Agency",
    description: "Premium digital marketing, branding, and web development services.",
    siteName: "Centerpoint Studio",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#06D691",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
