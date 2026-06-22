import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = { title: "Politique de confidentialite — CoachF" }

export default function Confidentialite() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand transition-colors mb-10">
        <ArrowLeft size={14} /> Retour
      </Link>
      <h1 className="text-3xl font-black text-offwhite mb-8">Politique de confidentialite</h1>
      <div className="flex flex-col gap-8 text-sm text-muted leading-relaxed">
        <section>
          <h2 className="text-base font-bold text-offwhite mb-2">Donnees collectees</h2>
          <p>CoachF collecte uniquement les donnees necessaires au fonctionnement du service : adresse email, nom d'equipe, et les statistiques des joueurs que vous saisissez.</p>
        </section>
        <section>
          <h2 className="text-base font-bold text-offwhite mb-2">Utilisation des donnees</h2>
          <p>Vos donnees ne sont jamais vendues a des tiers. Elles sont utilisees uniquement pour vous fournir le service CoachF et vous envoyer des communications liees a votre compte.</p>
        </section>
        <section>
          <h2 className="text-base font-bold text-offwhite mb-2">Vos droits</h2>
          <p>Conformement au RGPD, vous disposez d'un droit d'acces, de rectification et de suppression de vos donnees. Contactez-nous a perezalexandre430@gmail.com.</p>
        </section>
        <section>
          <h2 className="text-base font-bold text-offwhite mb-2">Hebergement des donnees</h2>
          <p>Les donnees sont stockees via Supabase (infrastructure PostgreSQL). Elles sont conservees en Europe.</p>
        </section>
      </div>
    </main>
  )
}
