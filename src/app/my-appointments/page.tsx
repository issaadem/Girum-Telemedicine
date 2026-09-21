"use client"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import Link from "next/link"
import { useRequireRole } from "@/lib/useRequireRole"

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
        .select(`
          id,
          scheduled_at,
          status,
          doctors ( profiles ( full_name ), specialties ( name ) )
        `)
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

  if (!allowed) return <p className="p-8">Checking access...</p>
  if (loading) return <p className="p-8">Loading...</p>
  if (error) return <p className="p-8 text-red-600">{error}</p>

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-6">My Appointments</h1>
      <div className="space-y-4">
        {appointments.map((appt) => (
          <div key={appt.id} className="border rounded p-4 flex justify-between items-center">
            <div>
              <p className="font-semibold">{appt.doctors?.profiles?.full_name}</p>
              <p className="text-sm text-gray-500">{appt.doctors?.specialties?.name}</p>
              <p className="text-sm text-gray-500">
                {new Date(appt.scheduled_at).toLocaleString()} — {appt.status}
              </p>
            </div>
            {appt.status === "confirmed" && (
              <Link href={`/call/${appt.id}`} className="bg-blue-600 text-white px-4 py-2 rounded text-sm">
                Join Call
              </Link>
            )}
          </div>
        ))}
        {appointments.length === 0 && <p>No appointments yet.</p>}
      </div>
    </div>
  )
}