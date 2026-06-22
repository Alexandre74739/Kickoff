import { Mail, MapPin } from "lucide-react"
import SectionTitle from "@/components/ui/SectionTitle"
import ContactForm from "./ContactForm"

export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-surface-2/40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 md:grid-cols-2 items-start">
          <div className="flex flex-col gap-10">
            <SectionTitle
              label="Contact"
              title="Une question ?"
              subtitle="Notre equipe vous repond dans les 24 heures. N'hesitez pas a nous contacter pour toute question sur CoachF."
            />
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-sm text-muted">
                <Mail size={16} className="text-brand shrink-0" />
                <span>perezalexandre430@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted">
                <MapPin size={16} className="text-brand shrink-0" />
                <span>France</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/5 bg-surface-2 p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
