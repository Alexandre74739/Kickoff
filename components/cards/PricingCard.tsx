import { Check } from "lucide-react"
import Button from "@/components/ui/Button"

type PricingCardProps = {
  name: string
  price: string
  period?: string
  description: string
  features: string[]
  highlighted?: boolean
  cta: string
}

export default function PricingCard({
  name, price, period, description, features, highlighted, cta,
}: PricingCardProps) {
  return (
    <div className={`flex flex-col gap-6 rounded-2xl p-8 border transition-all ${
      highlighted
        ? "border-brand/50 bg-surface-2 shadow-[0_0_40px_rgba(0,255,156,0.08)]"
        : "border-white/5 bg-surface-2"
    }`}>
      {highlighted && (
        <span className="w-fit rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
          Recommande
        </span>
      )}
      <div>
        <h3 className="text-lg font-bold text-offwhite">{name}</h3>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-4xl font-black text-offwhite">{price}</span>
        {period && <span className="text-sm text-muted">{period}</span>}
      </div>
      <ul className="flex flex-col gap-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-muted">
            <Check size={16} className="shrink-0 mt-0.5 text-brand" />
            {f}
          </li>
        ))}
      </ul>
      <Button variant={highlighted ? "primary" : "outline"} className="w-full mt-auto">
        {cta}
      </Button>
    </div>
  )
}
