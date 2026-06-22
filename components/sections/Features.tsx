import { Users, Star, BarChart2, Trophy, Map } from "lucide-react"
import SectionTitle from "@/components/ui/SectionTitle"
import FeatureCard from "@/components/cards/FeatureCard"
import GlowOrb from "@/components/ui/GlowOrb"
import TerrainDemoWrapper from "@/components/terrain/TerrainDemoWrapper"

const features = [
  { icon: Users, title: "Gestion d'equipe", description: "Creez votre equipe, ajoutez vos joueurs avec nom, age, poste et photo en quelques secondes." },
  { icon: Star, title: "Notation post-match", description: "Attribuez une note de 1 a 10 apres chaque match. L'historique se construit automatiquement sur toute la saison." },
  { icon: BarChart2, title: "Cartes style FIFA", description: "Chaque joueur dispose d'une fiche visuelle avec ses 6 stats cles et sa note globale mise a jour en temps reel." },
  { icon: Trophy, title: "Classement de l'equipe", description: "Visualisez d'un coup d'oeil les joueurs les plus performants, tries par note moyenne sur la saison." },
]

export default function Features() {
  return (
    <section id="fonctionnalites" className="relative py-28 overflow-hidden">
      <GlowOrb className="left-0 top-1/2 -translate-y-1/2" size="w-96 h-96" opacity="opacity-[0.07]" />

      <div className="relative mx-auto max-w-7xl px-6 flex flex-col gap-20">
        <SectionTitle
          label="Fonctionnalites"
          title="Tout ce dont vous avez besoin"
          subtitle="Des outils simples et efficaces penses pour le terrain, pas pour les statisticiens. Prenez de meilleures decisions, match apres match."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => <FeatureCard key={f.title} {...f} />)}
        </div>

        <div className="flex flex-col gap-6 rounded-2xl green-border bg-surface-2 p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand shrink-0">
              <Map size={20} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-offwhite">Composition interactive</h3>
              <p className="text-sm text-muted">
                Glissez vos joueurs depuis le panneau de recherche vers leur poste sur le terrain.
                Cliquez sur un joueur place pour le retirer.
              </p>
            </div>
          </div>
          <TerrainDemoWrapper />
        </div>
      </div>
    </section>
  )
}
