import FooterLinks from "./FooterLinks"

const nav = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "A propos" },
  { href: "#fonctionnalites", label: "Fonctionnalites" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#contact", label: "Contact" },
]

const legal = [
  { href: "/mentions-legales", label: "Mentions legales" },
  { href: "/confidentialite", label: "Politique de confidentialite" },
  { href: "/cookies", label: "Gestion des cookies" },
]

const product = [
  { href: "#fonctionnalites", label: "Cartes joueurs" },
  { href: "#fonctionnalites", label: "Composition interactive" },
  { href: "#tarifs", label: "Tarif Premium" },
  { href: "#contact", label: "Support" },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface-2">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="flex flex-col gap-4">
          <a href="#accueil" className="text-2xl font-black text-brand tracking-tight">CoachF</a>
          <p className="text-sm text-muted leading-relaxed">
            La plateforme de statistiques football pensee pour les clubs amateurs de France.
          </p>
          <p className="text-xs text-muted-2">perezpixel.com</p>
        </div>

        <FooterLinks title="Navigation" links={nav} />
        <FooterLinks title="Produit" links={product} />
        <FooterLinks title="Informations legales" links={legal} />
      </div>

      <div className="border-t border-white/5 mx-auto max-w-7xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-muted-2">
          &copy; {new Date().getFullYear()} CoachF. Tous droits reserves.
        </p>
        <p className="text-xs text-muted-2">
          Fait avec passion pour le football amateur.
        </p>
      </div>
    </footer>
  )
}
