import type { Metadata, Viewport } from "next"
import { Geist_Mono, Outfit, Unbounded } from "next/font/google"
import { AppProviders } from "@/components/providers/AppProviders"
import { Navigation } from "@/components/layout/Navigation"
import { Footer } from "@/components/layout/Footer"
import { site } from "@/data/navigation"
import "./globals.css"

const display = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
  weight: ["400", "500", "700"],
})

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["300", "400", "500", "600"],
})

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: site.title,
    template: "%s — COSMORA",
  },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#03040a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <AppProviders>
          <a href="#content" className="skip-link">
            Skip to content
          </a>
          <Navigation />
          <main id="content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  )
}
