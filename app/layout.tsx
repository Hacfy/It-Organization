import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/providers/theme-provider"
import { ToasterProvider } from "@/providers/toaster-provider"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Organization Admin Panel",
  description: "Modern admin panel for organization management",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <Suspense fallback={null}>
            {children}
            <ToasterProvider />
          </Suspense>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
