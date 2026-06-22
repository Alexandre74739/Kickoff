import Image from "next/image"
import { ArrowRight } from "lucide-react"
import Button from "@/components/ui/Button"

export default function Hero() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
      <Image
        src="/background.png"
        alt=""
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-linear-to-r from-surface from-35% via-surface/80 via-60% to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-surface/60 via-transparent to-surface/30" />

      <div className="relative mx-auto max-w-7xl w-full px-6 py-24">
        <div className="flex flex-col gap-7 max-w-xl">
          <span className="w-fit rounded-full border border-brand/30 bg-brand/5 px-4 py-1.5 text-xs font-semibold text-brand">
            Plateforme gratuite pour clubs amateurs
          </span>

          <h1 className="text-5xl font-black text-offwhite leading-[1.05] md:text-6xl lg:text-7xl">
            Pilotez votre equipe<br />
            <span className="text-brand">comme un pro</span>
          </h1>

          <p className="text-lg text-offwhite/70 leading-relaxed max-w-md">
            Notez vos joueurs, suivez leurs performances et prenez de meilleures decisions — le tout gratuitement, en francais.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button className="gap-2 px-8 py-3.5 text-base">
              Commencer gratuitement <ArrowRight size={18} />
            </Button>
            <Button variant="outline" className="px-8 py-3.5 text-base">
              Voir la demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
