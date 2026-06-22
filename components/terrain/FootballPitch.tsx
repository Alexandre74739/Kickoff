import DroppableZone from "./DroppableZone"
import type { MockPlayer, PitchPosition } from "./types"

type FootballPitchProps = {
  positions: PitchPosition[]
  placedPlayers: Record<string, MockPlayer>
  onRemove?: (positionId: string) => void
}

export default function FootballPitch({ positions, placedPlayers, onRemove }: FootballPitchProps) {
  return (
    <div className="relative w-full aspect-2/3 rounded-xl border border-white/10 green-glow">
      <svg className="absolute inset-0 w-full h-full rounded-xl" viewBox="0 0 200 300" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pitchGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d2e14" />
            <stop offset="50%" stopColor="#0f3317" />
            <stop offset="100%" stopColor="#0d2e14" />
          </linearGradient>
        </defs>
        <rect width="200" height="300" fill="url(#pitchGrad)" />
        {[50, 100, 150, 200, 250].map((y) => (
          <line key={y} x1="0" y1={y} x2="200" y2={y} stroke="#fff" strokeWidth="0.4" strokeOpacity="0.06" />
        ))}
        <rect x="2" y="2" width="196" height="296" fill="none" stroke="#fff" strokeWidth="1.5" strokeOpacity="0.25" rx="2" />
        <line x1="2" y1="150" x2="198" y2="150" stroke="#fff" strokeWidth="1" strokeOpacity="0.25" />
        <circle cx="100" cy="150" r="24" fill="none" stroke="#fff" strokeWidth="1" strokeOpacity="0.2" />
        <circle cx="100" cy="150" r="2.5" fill="#fff" fillOpacity="0.3" />
        <rect x="58" y="2" width="84" height="38" fill="none" stroke="#fff" strokeWidth="1" strokeOpacity="0.2" />
        <rect x="78" y="2" width="44" height="17" fill="none" stroke="#fff" strokeWidth="1" strokeOpacity="0.2" />
        <rect x="58" y="260" width="84" height="38" fill="none" stroke="#fff" strokeWidth="1" strokeOpacity="0.2" />
        <rect x="78" y="281" width="44" height="17" fill="none" stroke="#fff" strokeWidth="1" strokeOpacity="0.2" />
        <circle cx="100" cy="40" r="2" fill="#fff" fillOpacity="0.3" />
        <circle cx="100" cy="260" r="2" fill="#fff" fillOpacity="0.3" />
      </svg>

      {positions.map((pos) => (
        <DroppableZone
          key={pos.id}
          position={pos}
          player={placedPlayers[pos.id]}
          onRemove={onRemove}
        />
      ))}
    </div>
  )
}
