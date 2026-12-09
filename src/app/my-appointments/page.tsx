"use client"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import Link from "next/link"
import { useRequireRole } from "@/lib/useRequireRole"
import LoadingSpinner from "@/components/LoadingSpinner"

interface Appointment {
  id: string
  scheduled_at: string
  status: string
  doctors: { profiles: { full_name: string } | null; specialties: { name: string } | null } | null
}

export default function MyAppointmentsPage() {
  const allowed = useRequireRole(["patient"])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!allowed) return
    async function loadAppointments() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data, error } = await supabase
        .from("appointments")
        .select(`id, scheduled_at, status, doctors ( profiles ( full_name ), specialties ( name ) )`)
        .eq("patient_id", user.id)
        .order("scheduled_at", { ascending: true })
      if (error) {
        setError(error.message)
      } else {
        setAppointments((data as unknown as Appointment[]) || [])
      }
      setLoading(false)
    }
    loadAppointments()
  }, [allowed])

  if (!allowed) return <LoadingSpinner label="Checking access..." />
  if (loading) return <LoadingSpinner label="Loading your appointments..." />
  if (error) return <p className="max-w-3xl mx-auto px-6 py-16 text-red-600">{error}</p>

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-8">My Appointments</h1>
      <div className="space-y-3">
        {appointments.map((appt) => (
          <div key={appt.id} className="card border-l-4 border-l-primary p-5 flex justify-between items-center">
            <div>
              <p className="font-semibold">{appt.doctors?.profiles?.full_name}</p>
              <p className="text-sm text-primary">{appt.doctors?.specialties?.name}</p>
              <p className="text-sm text-ink/60">
                {new Date(appt.scheduled_at).toLocaleString()} &middot; {appt.status}
              </p>
            </div>
            {appt.status === "confirmed" && (
              <Link href={`/call/${appt.id}`} className="btn-animated bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-full text-sm font-medium">
                Join Call
              </Link>
            )}
          </div>
        ))}
        {appointments.length === 0 && <p className="text-ink/60">No appointments yet.</p>}
      </div>
    </div>
  )
}