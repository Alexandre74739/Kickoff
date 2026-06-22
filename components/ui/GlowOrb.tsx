type GlowOrbProps = {
  className?: string
  size?: string
  opacity?: string
}

export default function GlowOrb({
  className = "",
  size = "w-[500px] h-[500px]",
  opacity = "opacity-[0.12]",
}: GlowOrbProps) {
  return (
    <div
      aria-hidden="true"
      className={`absolute rounded-full bg-brand blur-[120px] pointer-events-none ${size} ${opacity} ${className}`}
    />
  )
}
