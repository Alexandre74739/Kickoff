"use client"

import { useDroppable } from "@dnd-kit/core"
import type { MockPlayer, PitchPosition } from "./types"

type DroppableZoneProps = {
  position: PitchPosition
  player?: MockPlayer
  onRemove?: (positionId: string) => void
}

export default function DroppableZone({ position, player, onRemove }: DroppableZoneProps) {
  const { isOver, setNodeRef } = useDroppable({ id: position.id })

  return (
    <div
      ref={setNodeRef}
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
      className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
    >
      {player ? (
        <div className="flex flex-col items-center gap-0.5 group">
          <div
            className={`w-11 h-11 rounded-full bg-brand/20 border-2 border-brand flex items-center justify-center cursor-pointer transition-transform ${isOver ? "scale-110" : "group-hover:scale-105"}`}
            onClick={() => onRemove?.(position.id)}
            title="Cliquer pour retirer"
          >
            <span className="text-[11px] font-black text-brand">{player.overall}</span>
          </div>
          <span className="text-[9px] text-offwhite font-semibold bg-surface/90 px-1.5 py-0.5 rounded whitespace-nowrap">
            {player.name}
          </span>
        </div>
      ) : (
        <div
          className={`w-11 h-11 rounded-full border-2 border-dashed flex items-center justify-center transition-all ${
            isOver
              ? "border-brand bg-brand/15 scale-110 shadow-[0_0_16px_rgba(0,255,156,0.3)]"
              : "border-white/25 hover:border-brand/50"
          }`}
        >
          <span className="text-[9px] text-white/40 font-semibold">{position.label}</span>
        </div>
      )}
    </div>
  )
}
