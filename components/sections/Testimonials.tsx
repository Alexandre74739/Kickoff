import { Quote } from "lucide-react"
import SectionTitle from "@/components/ui/SectionTitle"
import GlowOrb from "@/components/ui/GlowOrb"

const testimonials = [
  {
    quote: "Apres 3 ans a noter mes joueurs sur un cahier, CoachF m'a change la vie. Mes joueurs sont motives quand ils voient leur note progresser match apres match.",
    name: "Thomas R.",
    role: "Coach U19, FC Belleville",
    rating: 5,
  },
  {
    quote: "Simple, efficace, en francais. Exactement ce dont j'avais besoin pour mon U17. La carte style FIFA a cree une vraie emulation dans le vestiaire.",
    name: "Marie L.",
    role: "Educatrice, AS Montrouge",
    rating: 5,
  },
  {
    quote: "Mes joueurs se depassent pour ameliorer leur note globale. La composition interactive me permet de preparer mes matchs le soir avant. Indispensable.",
    name: "Karim B.",
    role: "Entraineur senior, ES Poissy",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="relative py-28 overflow-hidden">
      <GlowOrb className="left-1/2 -translate-x-1/2 top-0" size="w-[700px] h-64" opacity="opacity-[0.06]" />

      <div className="relative mx-auto max-w-7xl px-6 flex flex-col gap-14">
        <SectionTitle
          label="Temoignages"
          title="Ils font confiance a CoachF"
          subtitle="Des coachs amateurs de toute la France utilisent CoachF chaque semaine pour suivre leurs joueurs."
          centered
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map(({ quote, name, role, rating }) => (
            <div key={name} className="flex flex-col gap-5 rounded-2xl bg-surface-2 border border-white/5 p-7 hover:border-brand/20 transition-colors">
              <Quote size={20} className="text-brand opacity-60 shrink-0" />
              <p className="text-sm text-muted leading-relaxed flex-1">{quote}</p>
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div>
                  <p className="text-sm font-semibold text-offwhite">{name}</p>
                  <p className="text-xs text-muted">{role}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: rating }).map((_, i) => (
                    <span key={i} className="text-brand text-sm">&#9733;</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
