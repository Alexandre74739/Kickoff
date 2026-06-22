type FooterLinksProps = {
  title: string
  links: { href: string; label: string }[]
}

export default function FooterLinks({ title, links }: FooterLinksProps) {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-xs font-semibold uppercase tracking-widest text-brand">{title}</h4>
      <ul className="flex flex-col gap-2.5">
        {links.map(({ href, label }) => (
          <li key={label}>
            <a href={href} className="text-sm text-muted hover:text-offwhite transition-colors">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
