"use client"
import { useEffect, useState, type ReactNode } from "react"
import Link from "next/link"
import { CalendarCheck, FileText, Mic, Stethoscope, type LucideIcon } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { useAuth } from "@/components/AuthProvider"

interface Appt {
  id: string
  scheduled_at: string
  status: string
}

const primaryButton =
  "btn-animated bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-full font-medium"
const outlineButton =
  "btn-animated border border-border bg-surface px-8 py-3.5 rounded-full font-medium hover:border-primary"

const patientTiles: { label: string; desc: string; href: string; icon: LucideIcon }[] = [
  { label: "Doctors", desc: "Browse specialists", href: "/doctors", icon: Stethoscope },
  { label: "My Appointments", desc: "Upcoming and past", href: "/my-appointments", icon: CalendarCheck },
  { label: "Voice Checker", desc: "Speak in Amharic", href: "/voice-check", icon: Mic },
  { label: "My Records", desc: "History and prescriptions", href: "/records", icon: FileText },
]

function Hero({ eyebrow, text, children }: { eyebrow: string; text: string; children: ReactNode }) {
  return (
    <section className="card hero-enter p-8 md:p-12 mb-8">
      <p className="text-accent font-semibold mb-2">{eyebrow}</p>
      <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">Welcome to Girum Hospital</h1>
      <p className="text-ink/60 max-w-xl mb-8">{text}</p>
      <div className="flex flex-wrap gap-4">{children}</div>
    </section>
  )
}

function PatientDashboard({ userId, firstName }: { userId: string; firstName: string }) {
  const [next, setNext] = useState<Appt | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let active = true
    supabase
      .from("appointments")
      .select("id, scheduled_at, status")
      .eq("patient_id", userId)
      .in("status", ["pending", "confirmed"])
      .gte("scheduled_at", new Date().toISOString())
      .order("scheduled_at", { ascending: true })
      .limit(1)
      .then(({ data }) => {
        if (!active) return
        setNext((data?.[0] as Appt | undefined) ?? null)
        setLoaded(true)
      })
    return () => {
      active = false
    }
  }, [userId])

  return (
    <>
      <Hero
        eyebrow={`Hello, ${firstName}`}
        text="Book a video consultation with a Girum Hospital specialist, or describe your symptoms in Amharic or English and get guided to the right care."
      >
        <Link href="/book" className={primaryButton}>Book Appointment</Link>
        <Link href="/symptom-check" className={outlineButton}>Symptom Checker</Link>
      </Hero>

      <section className="card p-6 mb-8">
        <h2 className="text-lg font-bold mb-3">Next appointment</h2>
        {!loaded && <p className="text-sm text-ink/50">Checking your schedule...</p>}
        {loaded && next && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-semibold">{new Date(next.scheduled_at).toLocaleString()}</p>
              <span className="inline-block mt-2 text-xs font-medium px-3 py-1 rounded-full bg-tile text-ink/70">
                {next.status}
              </span>
            </div>
            <Link href="/my-appointments" className={outlineButton}>View Appointments</Link>
          </div>
        )}
        {loaded && !next && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-ink/60">You have no upcoming appointments.</p>
            <Link href="/book" className="text-sm font-medium text-primary hover:underline">Book one now</Link>
          </div>
        )}
      </section>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {patientTiles.map((tile) => (
          <Link key={tile.href} href={tile.href} className="card btn-animated p-5 flex flex-col gap-3">
            <span className="w-11 h-11 rounded-full bg-tile flex items-center justify-center">
              <tile.icon className="w-5 h-5 text-primary" />
            </span>
            <div>
              <p className="font-semibold text-sm">{tile.label}</p>
              <p className="text-xs text-ink/50">{tile.desc}</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  )
}

function DoctorDashboard({ userId, firstName }: { userId: string; firstName: string }) {
  const [counts, setCounts] = useState<{ pending: number; upcoming: number } | null>(null)

  useEffect(() => {
    let active = true
    supabase
      .from("appointments")
      .select("id, scheduled_at, status")
      .eq("doctor_id", userId)
      .then(({ data }) => {
        if (!active) return
        const rows = (data as Appt[] | null) ?? []
        const now = Date.now()
        setCounts({
          pending: rows.filter((r) => r.status === "pending").length,
          upcoming: rows.filter((r) => r.status === "confirmed" && new Date(r.scheduled_at).getTime() >= now).length,
        })
      })
    return () => {
      active = false
    }
  }, [userId])

  return (
    <>
      <Hero
        eyebrow={`Hello, Dr. ${firstName}`}
        text="Review appointment requests, confirm your schedule, join video calls and write prescriptions."
      >
        <Link href="/dashboard" className={primaryButton}>View Appointments</Link>
      </Hero>

      <section className="grid sm:grid-cols-2 gap-4">
        <div className="card p-6">
          <p className="text-sm text-ink/60 mb-1">Pending requests</p>
          <p className="text-4xl font-bold font-serif">{counts ? counts.pending : "-"}</p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-ink/60 mb-1">Confirmed upcoming</p>
          <p className="text-4xl font-bold font-serif">{counts ? counts.upcoming : "-"}</p>
        </div>
      </section>
    </>
  )
}

function AdminDashboard({ firstName }: { firstName: string }) {
  return (
    <Hero
      eyebrow={`Hello, ${firstName}`}
      text="See hospital-wide statistics for appointments, patients and payments."
    >
      <Link href="/admin" className={primaryButton}>Open Admin Dashboard</Link>
    </Hero>
  )
}

export default function RoleDashboard() {
  const { role, userId, fullName } = useAuth()
  const firstName = fullName?.split(" ")[0] || "there"

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      {role === "patient" && userId && <PatientDashboard userId={userId} firstName={firstName} />}
      {role === "doctor" && userId && <DoctorDashboard userId={userId} firstName={firstName} />}
      {role === "admin" && <AdminDashboard firstName={firstName} />}
    </div>
  )
}