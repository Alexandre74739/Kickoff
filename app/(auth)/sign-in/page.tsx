import Link from "next/link"
import AuthForm from "@/components/auth/AuthForm"
import { login } from "@/app/actions/auth"

export const metadata = { title: "Connexion — CoachF" }

export default function SignInPage() {
  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-white/5 bg-surface-2 p-8">
      <div>
        <h1 className="text-xl font-bold text-offwhite">Connexion</h1>
        <p className="text-sm text-muted mt-1">Bon retour sur CoachF.</p>
      </div>

      <AuthForm mode="sign-in" action={login} />

      <p className="text-center text-sm text-muted">
        Pas encore de compte ?{" "}
        <Link href="/sign-up" className="text-brand hover:underline font-medium">
          Creer un compte
        </Link>
      </p>
    </div>
  )
}
