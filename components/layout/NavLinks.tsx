const links = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "A propos" },
  { href: "#fonctionnalites", label: "Fonctionnalites" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#contact", label: "Contact" },
]

type NavLinksProps = {
  className?: string
  onClick?: () => void
}

export default function NavLinks({ className = "", onClick }: NavLinksProps) {
  return (
    <>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onClick}
          className={`text-sm text-muted hover:text-brand transition-colors duration-150 ${className}`}
        >
          {link.label}
        </a>
      ))}
    </>
  )
}
