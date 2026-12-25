import type React from "react"
import type { Metadata, Viewport } from "next"
import { Mona_Sans } from "next/font/google"
import "./globals.css"

const mona = Mona_Sans({
  subsets: ["latin"],
  variable: "--font-mona",
  display: "swap",
})

const title = "AMS Labs | Software development and products"
const description =
  "AMS Labs designs, builds and runs software for businesses, and makes Nexus, the HR platform for attendance, leave, payroll and audit."

export const metadata: Metadata = {
  title,
  description,
  keywords: ["software development", "web development", "SaaS", "HRCMS", "Nexus", "AMS Labs", "custom software"],
  icons: {
    icon: "/Logo_short.svg",
  },
  openGraph: {
    title,
    description,
    siteName: "AMS Labs",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={mona.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
