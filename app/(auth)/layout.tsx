import GlowOrb from "@/components/ui/GlowOrb"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-surface px-4">
      <GlowOrb className="left-1/2 -translate-x-1/2 top-0" size="w-[600px] h-64" opacity="opacity-[0.08]" />
      <div className="relative w-full max-w-sm">
        <a href="/" className="block text-center text-2xl font-black text-brand mb-8 tracking-tight">
          CoachF
        </a>
        {children}
      </div>
    </div>
  )
}
