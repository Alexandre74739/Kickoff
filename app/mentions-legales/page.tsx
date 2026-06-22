import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export const metadata = { title: "Mentions legales — CoachF" }

export default function MentionsLegales() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand transition-colors mb-10">
        <ArrowLeft size={14} /> Retour
      </Link>
      <h1 className="text-3xl font-black text-offwhite mb-8">Mentions legales</h1>
      <div className="flex flex-col gap-8 text-sm text-muted leading-relaxed">
        <section>
          <h2 className="text-base font-bold text-offwhite mb-2">Editeur du site</h2>
          <p>Alexandre Perez — perezpixel.com</p>
          <p>Email : perezalexandre430@gmail.com</p>
        </section>
        <section>
          <h2 className="text-base font-bold text-offwhite mb-2">Hebergement</h2>
          <p>Le site est heberge sur GitHub Pages, service de GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA.</p>
        </section>
        <section>
          <h2 className="text-base font-bold text-offwhite mb-2">Propriete intellectuelle</h2>
          <p>L'ensemble des contenus presentes sur CoachF (textes, images, logos) sont la propriete exclusive d'Alexandre Perez, sauf mention contraire. Toute reproduction est interdite sans autorisation prealable.</p>
        </section>
      </div>
    </main>
  )
}
