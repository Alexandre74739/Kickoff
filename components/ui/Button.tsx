import { ButtonHTMLAttributes } from "react"

type Variant = "primary" | "outline" | "ghost"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
}

const styles: Record<Variant, string> = {
  primary:
    "bg-brand text-surface font-semibold hover:bg-brand/90 active:scale-95",
  outline:
    "border border-brand text-brand hover:bg-brand/10 active:scale-95",
  ghost:
    "text-offwhite hover:text-brand hover:bg-white/5 active:scale-95",
}

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition-all duration-150 cursor-pointer ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
