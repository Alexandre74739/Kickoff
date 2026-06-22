import { UserPlus, Users, ClipboardList, BarChart2 } from "lucide-react"
import SectionTitle from "@/components/ui/SectionTitle"

const steps = [
  {
    icon: Users,
    title: "Creez votre equipe",
    description: "Donnez un nom a votre club, choisissez vos couleurs. Votre espace est pret en moins d'une minute.",
  },
  {
    icon: UserPlus,
    title: "Ajoutez vos joueurs",
    description: "Renseignez le nom, le poste, l'age et la photo de chaque joueur. Jusqu'a 25 joueurs en version gratuite.",
  },
  {
    icon: ClipboardList,
    title: "Notez apres chaque match",
    description: "En fin de match, attribuez une note de 1 a 10 a chacun. La note globale se met a jour automatiquement.",
  },
  {
    icon: BarChart2,
    title: "Analysez les performances",
    description: "Consultez les cartes style FIFA, le classement de l'equipe et l'historique complet de la saison.",
  },
]

export default function HowItWorks() {
  return (
    <section className="py-28 bg-surface-2/50">
      <div className="mx-auto max-w-7xl px-6 flex flex-col gap-16">
        <SectionTitle
          label="Comment ca marche"
          title="Pret en 4 etapes"
          subtitle="Pas besoin d'etre developpeur. CoachF est concu pour etre utilise directement sur le bord du terrain."
          centered
        />

        <div className="relative grid gap-8 md:grid-cols-4">
          <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-brand/20 to-transparent" />

          {steps.map(({ icon: Icon, title, description }, i) => (
            <div key={title} className="relative flex flex-col items-center text-center gap-4">
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-surface-3 green-border flex items-center justify-center green-glow">
                    <Icon size={24} className="text-brand" />
                  </div>
                  <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-surface text-[10px] font-black">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-base font-bold text-offwhite">{title}</h3>
                <p className="text-sm text-muted leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
