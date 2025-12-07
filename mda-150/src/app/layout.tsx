import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { TooltipProvider } from "@/components/ui/tooltip"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: {
    default: "MDA-150 | Plataforma de Aprendizaje Acelerado con IA",
    template: "%s | MDA-150",
  },
  description:
    "Domina competencias profesionales en 150 horas con IA generativa. Compresión cognitiva, práctica deliberada y feedback en tiempo real.",
  keywords: [
    "aprendizaje acelerado",
    "IA generativa",
    "educación online",
    "desarrollo profesional",
    "edtech",
    "data science",
    "programación",
  ],
  authors: [{ name: "MDA-150" }],
  creator: "MDA-150",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "https://mda-150.com",
    siteName: "MDA-150",
    title: "MDA-150 | Plataforma de Aprendizaje Acelerado con IA",
    description:
      "Domina competencias profesionales en 150 horas con IA generativa.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MDA-150 - Aprendizaje Acelerado con IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MDA-150 | Aprendizaje Acelerado con IA",
    description:
      "Domina competencias profesionales en 150 horas con IA generativa.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        <TooltipProvider>
          {children}
        </TooltipProvider>
      </body>
    </html>
  )
}
