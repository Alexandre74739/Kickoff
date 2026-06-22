"use client"

import { useActionState } from "react"
import { sendContact } from "@/app/actions/contact"
import Button from "@/components/ui/Button"

const inputClass =
  "w-full rounded-xl bg-surface-3 border border-white/5 px-4 py-3 text-sm text-offwhite placeholder:text-muted focus:outline-none focus:border-brand/40 transition-colors"

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, null)

  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-muted uppercase tracking-wide">Nom</label>
          <input name="name" placeholder="Jean Dupont" className={inputClass} required />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-medium text-muted uppercase tracking-wide">Email</label>
          <input name="email" type="email" placeholder="jean@club.fr" className={inputClass} required />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-muted uppercase tracking-wide">Message</label>
        <textarea name="message" rows={5} placeholder="Votre message..." className={inputClass} required />
      </div>

      {state && (
        <p className={`text-sm ${state.success ? "text-brand" : "text-red-400"}`}>
          {state.message}
        </p>
      )}

      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Envoi en cours..." : "Envoyer le message"}
      </Button>
    </form>
  )
}
