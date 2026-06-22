"use client"

import { useState } from "react"
import {
  DndContext, DragEndEvent, DragStartEvent, DragOverlay,
  PointerSensor, TouchSensor, useSensor, useSensors,
} from "@dnd-kit/core"
import FootballPitch from "./FootballPitch"
import PlayerSearchPanel from "./PlayerSearchPanel"
import PlayerChip from "./PlayerChip"
import { MOCK_PLAYERS, PITCH_POSITIONS } from "./mockData"
import type { MockPlayer } from "./types"

export default function TerrainDemo() {
  const [placed, setPlaced] = useState<Record<string, MockPlayer>>({})
  const [active, setActive] = useState<MockPlayer | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 8 } })
  )

  function handleDragStart(e: DragStartEvent) {
    setActive(e.active.data.current?.player ?? null)
  }

  function handleDragEnd(e: DragEndEvent) {
    setActive(null)
    if (!e.over || !active) return
    setPlaced((prev) => ({ ...prev, [e.over!.id]: active }))
  }

  function handleRemove(positionId: string) {
    setPlaced((prev) => {
      const next = { ...prev }
      delete next[positionId]
      return next
    })
  }

  const usedIds = new Set(Object.values(placed).map((p) => p.id))
  const available = MOCK_PLAYERS.filter((p) => !usedIds.has(p.id))

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex flex-col md:flex-row gap-6 items-start justify-center">
        <div className="w-full max-w-55 mx-auto md:mx-0 shrink-0">
          <FootballPitch positions={PITCH_POSITIONS} placedPlayers={placed} onRemove={handleRemove} />
        </div>
        <PlayerSearchPanel players={available} />
      </div>
      <DragOverlay dropAnimation={null}>
        {active ? <PlayerChip player={active} /> : null}
      </DragOverlay>
    </DndContext>
  )
}
