import type { MockPlayer, PitchPosition } from "./types"

export const MOCK_PLAYERS: MockPlayer[] = [
  { id: "1", name: "Lacazette", position: "ATT", overall: 85, speed: 82 },
  { id: "2", name: "Griezmann", position: "ATT", overall: 87, speed: 79 },
  { id: "3", name: "Pogba", position: "MIL", overall: 86, speed: 80 },
  { id: "4", name: "Kante", position: "MIL", overall: 89, speed: 83 },
  { id: "5", name: "Dembele", position: "ATT", overall: 84, speed: 93 },
  { id: "6", name: "Hernandez", position: "DEF", overall: 78, speed: 72 },
  { id: "7", name: "Varane", position: "DEF", overall: 85, speed: 74 },
  { id: "8", name: "Kimpembe", position: "DEF", overall: 82, speed: 70 },
  { id: "9", name: "Pavard", position: "DEF", overall: 80, speed: 71 },
  { id: "10", name: "Lloris", position: "GK", overall: 87, speed: 58 },
  { id: "11", name: "Maignan", position: "GK", overall: 85, speed: 60 },
]

export const PITCH_POSITIONS: PitchPosition[] = [
  { id: "GK", label: "GB", x: 50, y: 88 },
  { id: "LB", label: "AG", x: 15, y: 70 },
  { id: "LCB", label: "DC", x: 35, y: 72 },
  { id: "RCB", label: "DC", x: 65, y: 72 },
  { id: "RB", label: "DD", x: 85, y: 70 },
  { id: "LM", label: "MG", x: 20, y: 50 },
  { id: "CM", label: "MC", x: 50, y: 48 },
  { id: "RM", label: "MD", x: 80, y: 50 },
  { id: "LW", label: "AG", x: 20, y: 28 },
  { id: "ST", label: "AT", x: 50, y: 22 },
  { id: "RW", label: "AD", x: 80, y: 28 },
]
