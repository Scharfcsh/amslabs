import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Jomhuria } from "next/font/google"
// import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })


export const jomhuria = Jomhuria({
  subsets: ["latin"],
  weight: "400", // Jomhuria has only 400
  variable: "--font-jomhuria",
});
export const metadata: Metadata = {
  title: "AMS Labs | Software Development & Products",
  description: "AMS Labs is a software development company that builds products and delivers custom solutions. Home of Nexus HRCMS - the modern HR platform for organizations.",
  generator: "v0.app",
  keywords: ["software development", "web development", "SaaS", "HRCMS", "Nexus", "AMS Labs", "custom software"],
  icons: {
    icon: "/Logo_short.svg"
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        {/* <Analytics /> */}
      </body>
    </html>
  )
}
