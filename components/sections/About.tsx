import { ClipboardX, LineChart, CheckCircle } from "lucide-react"
import SectionTitle from "@/components/ui/SectionTitle"
import GlowOrb from "@/components/ui/GlowOrb"

const checkpoints = [
  "Gratuit pour toutes les equipes amateurs",
  "Interface en francais, pensee pour les benevoles",
  "Accessible sur ordinateur et telephone",
  "Aucune installation necessaire",
]

export default function About() {
  return (
    <section id="apropos" className="relative py-28 overflow-hidden">
      <GlowOrb className="right-0 top-1/2 -translate-y-1/2" size="w-80 h-80" opacity="opacity-[0.08]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionTitle
          label="A propos"
          title="Pense pour le football amateur"
          subtitle="18 000 clubs, 2 millions de licencies en France. Pourtant aucun outil simple et gratuit ne leur etait destine. Jusqu'a aujourd'hui."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-5 rounded-2xl border border-white/5 bg-surface-2 p-8 hover:border-brand/15 transition-colors">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
              <ClipboardX size={22} className="text-red-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-offwhite mb-2">Le probleme</h3>
              <p className="text-muted leading-relaxed">
                Aujourd'hui, un coach amateur gere son equipe avec des cahiers ou des feuilles Excel. Il n'existe aucun outil gratuit et accessible pour noter ses joueurs apres chaque match, comparer leurs statistiques et garder un historique sur toute la saison.
              </p>
              <p className="text-muted leading-relaxed mt-3">
                Les decisions se prennent au feeling. Les joueurs n'ont jamais de retour objectif sur leurs performances.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5 rounded-2xl green-border bg-surface-2 p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10">
              <LineChart size={22} className="text-brand" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-offwhite mb-2">La solution</h3>
              <p className="text-muted leading-relaxed">
                CoachF centralise tout en un seul endroit. Creez votre equipe, ajoutez vos joueurs, attribuez des notes apres chaque match et visualisez les performances sous forme de cartes style FIFA. Simple, rapide, efficace.
              </p>
            </div>
            <ul className="flex flex-col gap-2 mt-2">
              {checkpoints.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-muted">
                  <CheckCircle size={15} className="text-brand shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
