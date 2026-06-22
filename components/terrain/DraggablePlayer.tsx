"use client"

import { useDraggable } from "@dnd-kit/core"
import type { MockPlayer } from "./types"

export default function DraggablePlayer({ player }: { player: MockPlayer }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: player.id,
    data: { player },
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`flex items-center justify-between rounded-lg px-3 py-2 cursor-grab bg-surface-3 border border-white/5 hover:border-brand/40 transition-all select-none ${
        isDragging ? "opacity-30" : "opacity-100"
      }`}
    >
      <div>
        <p className="text-sm font-semibold text-offwhite">{player.name}</p>
        <p className="text-xs text-muted">{player.position}</p>
      </div>
      <span className="text-brand font-bold text-sm">{player.overall}</span>
    </div>
  )
}
