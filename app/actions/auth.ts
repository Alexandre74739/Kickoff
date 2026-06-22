"use server"

import bcrypt from "bcryptjs"
import { prisma } from "@/lib/prisma"
import { signIn } from "@/auth"
import { redirect } from "next/navigation"
import { AuthError } from "next-auth"

export type AuthState = { error: string } | null

export async function register(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  if (!name || !email || !password) return { error: "Tous les champs sont obligatoires." }
  if (password.length < 8) return { error: "Le mot de passe doit comporter au moins 8 caracteres." }

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return { error: "Un compte existe deja avec cet email." }

  const hash = await bcrypt.hash(password, 12)
  await prisma.user.create({ data: { name, email, password: hash } })

  redirect("/sign-in?registered=1")
}

export async function login(_prev: AuthState, formData: FormData): Promise<AuthState> {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/account",
    })
  } catch (e) {
    if (e instanceof AuthError) return { error: "Email ou mot de passe incorrect." }
    throw e
  }
  return null
}
