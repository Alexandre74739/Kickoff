type Stat = { label: string; value: number }

type PlayerCardStatsProps = {
  left: Stat[]
  right: Stat[]
}

export default function PlayerCardStats({ left, right }: PlayerCardStatsProps) {
  return (
    <div className="flex gap-4 justify-center w-full">
      <div className="flex flex-col gap-1">
        {left.map((s) => (
          <div key={s.label} className="flex items-center gap-1">
            <span className="text-brand font-bold text-sm w-6 text-right">{s.value}</span>
            <span className="text-[10px] text-offwhite/60 uppercase tracking-wide">{s.label}</span>
          </div>
        ))}
      </div>
      <div className="w-px bg-white/10" />
      <div className="flex flex-col gap-1">
        {right.map((s) => (
          <div key={s.label} className="flex items-center gap-1">
            <span className="text-brand font-bold text-sm w-6 text-right">{s.value}</span>
            <span className="text-[10px] text-offwhite/60 uppercase tracking-wide">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
