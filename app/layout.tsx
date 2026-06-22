import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import SessionProvider from "@/components/providers/SessionProvider"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })

export const metadata: Metadata = {
  title: "CoachF — Statistiques pour coachs amateurs",
  description:
    "La plateforme de statistiques football pensee pour les clubs amateurs. Notez vos joueurs, suivez leurs performances, prenez de meilleures decisions.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${geist.variable} scroll-smooth`}>
      <body className="min-h-screen bg-surface text-offwhite antialiased">
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  )
}
