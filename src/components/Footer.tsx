import Link from "next/link"

const columns = [
  { title: "Girum Telemedicine", links: [{ label: "About Girum Hospital", href: "/" }, { label: "Contact", href: "/" }] },
  { title: "For Patients", links: [{ label: "Find a Doctor", href: "/doctors" }, { label: "Book Appointment", href: "/book" }, { label: "Symptom Checker", href: "/symptom-check" }] },
  { title: "For Doctors", links: [{ label: "Doctor Dashboard", href: "/dashboard" }] },
  { title: "More", links: [{ label: "My Records", href: "/records" }, { label: "Voice Checker", href: "/voice-check" }] },
]

export default function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-6 py-16 mt-20">
      <div className="grid sm:grid-cols-4 gap-10 mb-10">
        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="font-semibold mb-4">{col.title}</h4>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-ink/60 hover:text-primary transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border pt-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-full bg-primary" />
          <span className="font-serif font-semibold">Girum Telemedicine</span>
        </div>
        <p className="text-xs text-ink/50">Addis Ababa, Ethiopia</p>
      </div>
    </footer>
  )
}