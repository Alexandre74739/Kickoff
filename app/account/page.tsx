import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { User, Mail, Shield, CheckCircle } from "lucide-react"
import Link from "next/link"
import Navbar from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

export const metadata = { title: "Mon compte — CoachF" }

export default async function AccountPage() {
  const session = await auth()
  if (!session) redirect("/sign-in")

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-surface pt-24 pb-16">
        <div className="mx-auto max-w-2xl px-6 flex flex-col gap-8">

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center">
              <User size={28} className="text-brand" />
            </div>
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-black text-offwhite">{session.user?.name ?? "Mon compte"}</h1>
              <div className="flex items-center gap-1.5">
                <CheckCircle size={13} className="text-brand" />
                <span className="text-xs text-brand font-medium">Connecte</span>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-2xl border border-white/5 bg-surface-2 p-6 flex flex-col gap-4">
              <h2 className="text-base font-bold text-offwhite">Informations du compte</h2>
              <div className="flex flex-col gap-3">
                <InfoRow icon={User} label="Nom" value={session.user?.name ?? "Non renseigne"} />
                <InfoRow icon={Mail} label="Email" value={session.user?.email ?? ""} />
                <InfoRow icon={Shield} label="Plan" value="Gratuit" accent />
              </div>
            </div>

            <div className="rounded-2xl border border-brand/20 bg-brand/5 p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-offwhite">Passer au Premium</p>
                <p className="text-xs text-muted mt-0.5">Export PDF, stats comparatives — 4,99 EUR/mois</p>
              </div>
              <Link href="/#tarifs" className="rounded-full bg-brand text-surface text-xs font-bold px-4 py-2 hover:bg-brand/90 transition-colors">
                Decouvrir
              </Link>
            </div>
          </div>

          <Link href="/" className="text-sm text-muted hover:text-brand transition-colors">
            Retour au site
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}

function InfoRow({ icon: Icon, label, value, accent }: { icon: typeof User; label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
      <Icon size={14} className="text-muted shrink-0" />
      <span className="text-xs text-muted w-16">{label}</span>
      <span className={`text-sm ${accent ? "text-brand font-semibold" : "text-offwhite"}`}>{value}</span>
    </div>
  )
}
