"use client"

import dynamic from "next/dynamic"

const TerrainDemo = dynamic(() => import("./TerrainDemo"), { ssr: false })

export default function TerrainDemoWrapper() {
  return <TerrainDemo />
}
