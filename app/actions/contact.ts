"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export type ContactState = {
  success: boolean
  message: string
} | null

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const message = formData.get("message") as string

  if (!name || !email || !message) {
    return { success: false, message: "Tous les champs sont obligatoires." }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { success: false, message: "Adresse email invalide." }
  }

  try {
    await resend.emails.send({
      from: "CoachF <contact@coachf.fr>",
      to: ["perezalexandre430@gmail.com"],
      subject: `Nouveau message de ${name}`,
      text: `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    })
    return { success: true, message: "Message envoye. Nous vous repondrons rapidement." }
  } catch {
    return { success: false, message: "Une erreur est survenue. Veuillez reessayer." }
  }
}
