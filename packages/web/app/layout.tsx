import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Nav } from "@/components/nav"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Price Intel - Price Intelligence Dashboard",
  description: "Monitor product prices across retailers",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <Nav />
        </Suspense>
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
        <Analytics />
      </body>
    </html>
  )
}
