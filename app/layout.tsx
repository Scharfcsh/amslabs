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
  title: "Personal Portfolio | Product & Code",
  description: "A readable, Wise-inspired portfolio showcasing modern web development and design.",
  generator: "v0.app",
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
