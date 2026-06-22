"use client"

import { useSession, signOut } from "next-auth/react"
import Link from "next/link"
import { User, LogOut, LayoutDashboard } from "lucide-react"
import Button from "@/components/ui/Button"

export default function NavbarUserMenu() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <div className="w-20 h-8 rounded-full bg-white/5 animate-pulse" />
  }

  if (!session) {
    return (
      <div className="flex items-center gap-3">
        <Link href="/sign-in">
          <Button variant="ghost" className="text-sm">Connexion</Button>
        </Link>
        <Link href="/sign-up">
          <Button className="text-sm">Commencer</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3">
      <Link href="/account" className="flex items-center gap-2 rounded-full bg-surface-3 border border-white/5 hover:border-brand/30 px-3 py-1.5 transition-colors">
        <div className="w-6 h-6 rounded-full bg-brand/20 flex items-center justify-center">
          <User size={12} className="text-brand" />
        </div>
        <span className="text-sm text-offwhite hidden sm:block max-w-24 truncate">
          {session.user?.name ?? session.user?.email}
        </span>
      </Link>
      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        className="text-muted hover:text-red-400 transition-colors p-1.5"
        title="Deconnexion"
      >
        <LogOut size={16} />
      </button>
    </div>
  )
}
