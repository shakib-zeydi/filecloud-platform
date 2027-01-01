import { Vazirmatn } from "next/font/google"

import NextTopLoader from "nextjs-toploader"
import { Toaster } from "sonner"

import { cn } from "@/lib/utils"

import { ThemeProvider } from "@/components/theme-provider"
import QueryProviders from "@/components/query-provider"

import "./globals.css"

const vazirMatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  display: "swap",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={cn("antialiased", vazirMatn.className)}
    >
      <body>
        <ThemeProvider>
          <QueryProviders>
            {children}
            <NextTopLoader showSpinner={true} color="#245c9e" height={3} />
            <Toaster
              dir="rtl"
              position="top-center"
              richColors={true}
              closeButton={true}
              style={{ fontFamily: vazirMatn.style.fontFamily }}
            />
          </QueryProviders>
        </ThemeProvider>
      </body>
    </html>
  )
}
