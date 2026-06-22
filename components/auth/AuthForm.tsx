"use client"

import { useActionState } from "react"
import type { AuthState } from "@/app/actions/auth"
import Button from "@/components/ui/Button"

const inputClass =
  "w-full rounded-xl bg-surface-3 border border-white/5 px-4 py-3 text-sm text-offwhite placeholder:text-muted focus:outline-none focus:border-brand/40 transition-colors"

type AuthFormProps = {
  mode: "sign-in" | "sign-up"
  action: (prev: AuthState, data: FormData) => Promise<AuthState>
}

export default function AuthForm({ mode, action }: AuthFormProps) {
  const [state, dispatch, pending] = useActionState(action, null)

  return (
    <form action={dispatch} className="flex flex-col gap-4">
      {mode === "sign-up" && (
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-muted uppercase tracking-wide">Nom</label>
          <input name="name" placeholder="Jean Dupont" className={inputClass} required />
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-muted uppercase tracking-wide">Email</label>
        <input name="email" type="email" placeholder="jean@club.fr" className={inputClass} required />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-muted uppercase tracking-wide">Mot de passe</label>
        <input name="password" type="password" placeholder="••••••••" className={inputClass} required />
      </div>

      {state?.error && (
        <p className="text-sm text-red-400">{state.error}</p>
      )}

      <Button type="submit" disabled={pending} className="w-full justify-center mt-2">
        {pending ? "Chargement..." : mode === "sign-in" ? "Se connecter" : "Creer mon compte"}
      </Button>
    </form>
  )
}
