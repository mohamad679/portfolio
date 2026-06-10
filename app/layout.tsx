import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import NeuralCanvas from "@/components/three/NeuralCanvas"
import LenisProvider from "@/components/providers/LenisProvider"
import PageEntrance from "@/components/ui/PageEntrance"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mohammadasgari.dev'),
  title: {
    default: 'Mohammad Asgari — AI Engineer & Data Scientist',
    template: '%s | Mohammad Asgari',
  },
  description: 'Data Scientist & Computer Vision Engineer at Politecnico di Torino. Building production-grade AI systems: Clinical GraphRAG, Self-Healing LLMOps, NeuroSight.',
  keywords: ['AI Engineer', 'Data Scientist', 'Computer Vision', 'LLMOps', 'GraphRAG', 'PyTorch', 'Politecnico di Torino', 'Deep Learning', 'LangGraph'],
  authors: [{ name: 'Mohammad Asgari' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://mohammadasgari.dev',
    siteName: 'Mohammad Asgari',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Mohammad Asgari — AI Engineer' }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={cn("dark", inter.variable)}>
      <body className="min-h-screen bg-[#050505] text-[#f1f5f9] font-sans antialiased selection:bg-violet-400 selection:text-white">
        <LenisProvider>
          <PageEntrance />
          <NeuralCanvas />
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </LenisProvider>
      </body>
    </html>
  )
}
