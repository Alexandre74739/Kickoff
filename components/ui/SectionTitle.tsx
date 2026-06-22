type SectionTitleProps = {
  label: string
  title: string
  subtitle?: string
  centered?: boolean
}

export default function SectionTitle({
  label,
  title,
  subtitle,
  centered = false,
}: SectionTitleProps) {
  const align = centered ? "items-center text-center" : "items-start"

  return (
    <div className={`flex flex-col gap-3 ${align}`}>
      <span className="text-xs font-semibold uppercase tracking-widest text-brand">
        {label}
      </span>
      <h2 className="text-3xl font-bold text-offwhite md:text-4xl">{title}</h2>
      {subtitle && (
        <p className="max-w-xl text-base text-muted leading-relaxed">{subtitle}</p>
      )}
    </div>
  )
}
