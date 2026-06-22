import SectionTitle from "@/components/ui/SectionTitle"
import PricingCard from "@/components/cards/PricingCard"

const plans = [
  {
    name: "Gratuit",
    price: "0",
    period: "EUR / mois",
    description: "Tout ce qu'il faut pour commencer.",
    features: [
      "1 equipe",
      "Jusqu'a 25 joueurs",
      "Notation post-match",
      "Cartes joueurs FIFA",
      "Classement de l'equipe",
      "Composition interactive",
    ],
    cta: "Commencer gratuitement",
    highlighted: false,
  },
  {
    name: "Premium",
    price: "4,99",
    period: "EUR / mois",
    description: "Pour les coachs qui veulent aller plus loin.",
    features: [
      "Equipes illimitees",
      "Joueurs illimites",
      "Tout le plan Gratuit",
      "Export PDF des cartes joueurs",
      "Statistiques comparatives",
      "Historique complet de saison",
    ],
    cta: "Demarrer l'essai",
    highlighted: true,
  },
]

export default function Pricing() {
  return (
    <section id="tarifs" className="py-28">
      <div className="mx-auto max-w-7xl px-6 flex flex-col gap-14">
        <SectionTitle
          label="Tarifs"
          title="Simple et transparent"
          subtitle="Commencez gratuitement, passez au premium quand vous en avez besoin."
          centered
        />
        <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto w-full">
          {plans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </div>
    </section>
  )
}
