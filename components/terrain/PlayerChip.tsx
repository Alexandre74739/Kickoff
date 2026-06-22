import type { MockPlayer } from "./types"

export default function PlayerChip({ player }: { player: MockPlayer }) {
  return (
    <div className="flex items-center gap-2 rounded-lg px-3 py-2 bg-brand/10 border border-brand/40 shadow-lg cursor-grabbing">
      <span className="text-brand font-black text-sm">{player.overall}</span>
      <div>
        <p className="text-xs font-semibold text-offwhite leading-none">{player.name}</p>
        <p className="text-[10px] text-muted">{player.position}</p>
      </div>
    </div>
  )
}
