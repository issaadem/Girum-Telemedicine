import Link from "next/link"

const columns = [
  { title: "Ethio Telemedicine", links: [{ label: "About Ethio Hospital", href: "/" }, { label: "Contact", href: "/" }] },
  { title: "For Patients", links: [{ label: "Find a Doctor", href: "/doctors" }, { label: "Book Appointment", href: "/book" }, { label: "Symptom Checker", href: "/symptom-check" }] },
  { title: "For Doctors", links: [{ label: "Doctor Dashboard", href: "/dashboard" }] },
  { title: "More", links: [{ label: "My Records", href: "/records" }, { label: "Voice Checker", href: "/voice-check" }] },
]

export default function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-16 mt-10 md:mt-20">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 mb-8 sm:mb-10">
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
          <span className="font-serif font-semibold">Ethio Telemedicine</span>
        </div>
        <p className="text-xs text-ink/50">Addis Ababa, Ethiopia</p>
      </div>
    </footer>
  )
}