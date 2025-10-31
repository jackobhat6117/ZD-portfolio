import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })

export const metadata: Metadata = {
  title: "Zewotir Desalegn Alemu | PR Strategist, Media Personality & Voice-Over Artist",
  description:
    "Discover Zewotir Desalegn Alemu - PR Strategist, Media Personality, and Professional Voice-Over Artist. Specializing in strategic communications, media hosting, and authentic storytelling.",
  keywords: ["PR strategist", "media personality", "voice-over artist", "communication consultant", "event host"],
  authors: [{ name: "Zewotir Desalegn Alemu" }],
  creator: "Zewotir Desalegn Alemu",
  metadataBase: new URL("https://zewotir.com"),
  canonical: "https://zewotir.com",
  robots: "index, follow, max-image-preview:large",
  alternates: {
    canonical: "https://zewotir.com",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zewotir.com",
    siteName: "Zewotir Desalegn Alemu",
    title: "Zewotir Desalegn Alemu | PR Strategist, Media Personality & Voice-Over Artist",
    description:
      "PR Strategist, Media Personality, and Professional Voice-Over Artist specializing in strategic communications and authentic storytelling.",
    images: [
      {
        url: "https://zewotir.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Zewotir Desalegn Alemu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@zewotir",
    creator: "@zewotir",
    title: "Zewotir Desalegn Alemu | PR Strategist & Media Personality",
    description:
      "Discover strategic communications, media hosting, and professional voice-over services from Zewotir Desalegn Alemu.",
    images: ["https://zewotir.com/twitter-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
  verification: {
    google: "google-site-verification-code",
  },
  category: "Media & Communications",
  applicationName: "Zewotir Desalegn Alemu",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Zewotir Desalegn Alemu",
              url: "https://zewotir.com",
              sameAs: [
                "https://www.linkedin.com/in/zewotir",
                "https://twitter.com/zewotir",
                "https://instagram.com/zewotir",
              ],
              jobTitle: ["PR Strategist", "Media Personality", "Voice-Over Artist"],
              image: "https://zewotir.com/profile-image.jpg",
              description:
                "PR Strategist, Media Personality, and Professional Voice-Over Artist specializing in strategic communications, media hosting, and authentic storytelling.",
              nationality: {
                "@type": "Country",
                name: "United States",
              },
            }),
          }}
        />
      </head>
      <body className={`font-sans antialiased ${_playfair.variable}`}>
        <Navigation />
        <main className="mt-16">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
