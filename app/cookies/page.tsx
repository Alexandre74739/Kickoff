import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = { title: "Gestion des cookies — CoachF" }

export default function Cookies() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand transition-colors mb-10">
        <ArrowLeft size={14} /> Retour
      </Link>
      <h1 className="text-3xl font-black text-offwhite mb-8">Gestion des cookies</h1>
      <div className="flex flex-col gap-8 text-sm text-muted leading-relaxed">
        <section>
          <h2 className="text-base font-bold text-offwhite mb-2">Qu'est-ce qu'un cookie ?</h2>
          <p>Un cookie est un petit fichier texte depose sur votre appareil lors de votre visite sur un site web. Il permet de conserver certaines informations entre deux visites.</p>
        </section>
        <section>
          <h2 className="text-base font-bold text-offwhite mb-2">Cookies utilises par CoachF</h2>
          <p><span className="text-offwhite font-medium">Cookies essentiels :</span> necessaires au fonctionnement du service (session d'authentification). Ils ne peuvent pas etre desactives.</p>
          <p className="mt-2"><span className="text-offwhite font-medium">Cookies analytiques :</span> nous aident a comprendre comment vous utilisez CoachF pour l'ameliorer. Vous pouvez les refuser.</p>
        </section>
        <section>
          <h2 className="text-base font-bold text-offwhite mb-2">Gerer vos preferences</h2>
          <p>Vous pouvez modifier vos preferences de cookies a tout moment en nous contactant a perezalexandre430@gmail.com ou via les parametres de votre navigateur.</p>
        </section>
      </div>
    </main>
  )
}
