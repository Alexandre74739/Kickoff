import Image from "next/image"
import PlayerCardStats from "./PlayerCardStats"

export type PlayerCardData = {
  overall: number
  position: string
  firstName: string
  lastName: string
  nationality: string
  club: string
  photo?: string
  vit: number
  tir: number
  pas: number
  dri: number
  def: number
  phy: number
}

export default function PlayerCard({ data }: { data: PlayerCardData }) {
  const leftStats = [
    { label: "VIT", value: data.vit },
    { label: "TIR", value: data.tir },
    { label: "PAS", value: data.pas },
  ]
  const rightStats = [
    { label: "DRI", value: data.dri },
    { label: "DEF", value: data.def },
    { label: "PHY", value: data.phy },
  ]

  return (
    <div
      className="relative flex flex-col items-center w-48 rounded-2xl border border-brand/30 bg-gradient-to-b from-surface-3 to-surface-2 shadow-[0_0_30px_rgba(0,255,156,0.15)] overflow-hidden"
      style={{ clipPath: "polygon(8% 0%, 92% 0%, 100% 6%, 100% 82%, 50% 100%, 0% 82%, 0% 6%)" }}
    >
      <div className="flex w-full justify-between items-start px-4 pt-4">
        <div className="flex flex-col items-center">
          <span className="text-4xl font-black text-brand leading-none">{data.overall}</span>
          <span className="text-xs font-bold text-offwhite/70 uppercase">{data.position}</span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[10px] text-offwhite/50">{data.nationality}</span>
          <span className="text-[10px] text-offwhite/50">{data.club}</span>
        </div>
      </div>

      <div className="relative w-28 h-28 mt-1">
        {data.photo ? (
          <Image src={data.photo} alt={data.lastName} fill className="object-cover object-top" />
        ) : (
          <div className="w-full h-full rounded-full bg-surface-3 flex items-center justify-center text-3xl text-brand/40 font-bold">
            {data.lastName[0]}
          </div>
        )}
      </div>

      <div className="w-full bg-brand/10 py-1 text-center">
        <span className="text-xs font-semibold text-offwhite/60 uppercase tracking-wider">{data.firstName}</span>
        <p className="text-base font-black text-offwhite uppercase tracking-widest leading-tight">{data.lastName}</p>
      </div>

      <div className="w-full px-3 py-3 bg-surface/60">
        <PlayerCardStats left={leftStats} right={rightStats} />
        <p className="text-center text-[9px] text-muted uppercase tracking-widest mt-2">De base</p>
      </div>
    </div>
  )
}
