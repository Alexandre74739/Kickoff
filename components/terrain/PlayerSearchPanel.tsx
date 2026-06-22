"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import DraggablePlayer from "./DraggablePlayer"
import type { MockPlayer } from "./types"

const POSITIONS = ["Tous", "GK", "DEF", "MIL", "ATT"]

type PlayerSearchPanelProps = {
  players: MockPlayer[]
}

export default function PlayerSearchPanel({ players }: PlayerSearchPanelProps) {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState("Tous")

  const filtered = players.filter((p) => {
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase())
    const matchesFilter = filter === "Tous" || p.position === filter
    return matchesQuery && matchesFilter
  })

  return (
    <div className="flex flex-col gap-3 w-48">
      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher..."
          className="w-full rounded-lg bg-surface-3 border border-white/5 pl-8 pr-3 py-2 text-sm text-offwhite placeholder:text-muted focus:outline-none focus:border-brand/40"
        />
      </div>

      <div className="flex gap-1 flex-wrap">
        {POSITIONS.map((pos) => (
          <button
            key={pos}
            onClick={() => setFilter(pos)}
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold transition-colors ${
              filter === pos ? "bg-brand text-surface" : "bg-surface-3 text-muted hover:text-offwhite"
            }`}
          >
            {pos}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-1.5 overflow-y-auto max-h-64">
        {filtered.map((p) => (
          <DraggablePlayer key={p.id} player={p} />
        ))}
      </div>
    </div>
  )
}
