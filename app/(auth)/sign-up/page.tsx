import Link from "next/link"
import AuthForm from "@/components/auth/AuthForm"
import { register } from "@/app/actions/auth"

export const metadata = { title: "Inscription — CoachF" }

export default function SignUpPage() {
  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-white/5 bg-surface-2 p-8">
      <div>
        <h1 className="text-xl font-bold text-offwhite">Creer un compte</h1>
        <p className="text-sm text-muted mt-1">Gratuit, sans carte bancaire.</p>
      </div>

      <AuthForm mode="sign-up" action={register} />

      <p className="text-center text-sm text-muted">
        Deja un compte ?{" "}
        <Link href="/sign-in" className="text-brand hover:underline font-medium">
          Se connecter
        </Link>
      </p>

      <p className="text-center text-xs text-muted-2 leading-relaxed">
        En creant un compte, vous acceptez nos{" "}
        <Link href="/mentions-legales" className="hover:text-muted">mentions legales</Link>
        {" "}et notre{" "}
        <Link href="/confidentialite" className="hover:text-muted">politique de confidentialite</Link>.
      </p>
    </div>
  )
}
