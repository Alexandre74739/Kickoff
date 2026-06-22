"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import NavLinks from "./NavLinks"
import NavbarUserMenu from "./NavbarUserMenu"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-surface/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#accueil" className="text-xl font-bold text-brand tracking-tight">
          CoachF
        </a>

        <div className="hidden md:flex items-center gap-8">
          <NavLinks />
        </div>

        <div className="hidden md:flex items-center">
          <NavbarUserMenu />
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-offwhite p-2 rounded-lg hover:bg-white/5"
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-white/5 bg-surface px-6 py-4 flex flex-col gap-4">
          <NavLinks className="text-base py-1" onClick={() => setOpen(false)} />
          <div className="pt-2 border-t border-white/5">
            <NavbarUserMenu />
          </div>
        </div>
      )}
    </header>
  )
}
