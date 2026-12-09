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
  patient_id: string
  profiles: { full_name: string } | null
}

export default function DoctorDashboard() {
  const allowed = useRequireRole(["doctor"])
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  async function loadAppointments() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      setError("You must be logged in as a doctor to view this page.")
      setLoading(false)
      return
    }

    const { data, error } = await supabase
      .from("appointments")
      .select(`
        id,
        scheduled_at,
        status,
        patient_id,
        profiles ( full_name )
      `)
      .eq("doctor_id", user.id)
      .order("scheduled_at", { ascending: true })

    if (error) {
      setError(error.message)
    } else {
      setAppointments((data as unknown as Appointment[]) || [])
    }
    setLoading(false)
  }

  useEffect(() => {
    if (allowed) {
      queueMicrotask(() => loadAppointments())
    }
  }, [allowed])

  async function updateStatus(appointmentId: string, status: string) {
    await supabase.from("appointments").update({ status }).eq("id", appointmentId)
    loadAppointments()
  }

  if (!allowed) return <LoadingSpinner label="Checking access..." />
  if (loading) return <LoadingSpinner label="Loading your appointments..." />
  if (error) return <p className="max-w-3xl mx-auto px-6 py-16 text-red-600">{error}</p>

  const statusStyles: Record<string, string> = {
    pending: "bg-tile text-ink/70",
    confirmed: "bg-primary/10 text-primary",
    completed: "bg-tile text-ink/50",
    cancelled: "bg-red-50 text-red-600",
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-8">Your Appointments</h1>
      <div className="space-y-4">
        {appointments.map((appt) => (
          <div key={appt.id} className="card border-l-4 border-l-primary p-5 flex flex-wrap justify-between items-center gap-4">
            <div>
              <p className="font-semibold">{appt.profiles?.full_name}</p>
              <p className="text-sm text-ink/60 mb-2">
                {new Date(appt.scheduled_at).toLocaleString()}
              </p>
              <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusStyles[appt.status] || "bg-tile"}`}>
                {appt.status}
              </span>
            </div>
            <div className="flex gap-2 items-center flex-wrap">
              {appt.status === "pending" && (
                <>
                  <button
                    onClick={() => updateStatus(appt.id, "confirmed")}
                    className="btn-animated bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-full text-sm font-medium"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => updateStatus(appt.id, "cancelled")}
                    className="btn-animated bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-medium"
                  >
                    Cancel
                  </button>
                </>
              )}
              {appt.status === "confirmed" && (
                <Link
                  href={`/prescribe/${appt.id}?patientId=${appt.patient_id}`}
                  className="btn-animated bg-accent hover:bg-accent-dark text-white px-4 py-2 rounded-full text-sm font-medium"
                >
                  Prescribe
                </Link>
              )}
              <Link href={`/call/${appt.id}`} className="btn-animated bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-full text-sm font-medium">
                Join Call
              </Link>
            </div>
          </div>
        ))}
        {appointments.length === 0 && <p className="text-ink/60">No appointments scheduled.</p>}
      </div>
    </div>
  )
}