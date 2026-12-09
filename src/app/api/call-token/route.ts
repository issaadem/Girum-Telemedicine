import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { AccessToken } from "livekit-server-sdk"

export async function POST(request: Request) {
  const apiKey = process.env.LIVEKIT_API_KEY
  const apiSecret = process.env.LIVEKIT_API_SECRET
  const serverUrl = process.env.NEXT_PUBLIC_LIVEKIT_URL
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

  if (!apiKey || !apiSecret || !serverUrl || !supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: "Video service is not configured" }, { status: 500 })
  }

  const authHeader = request.headers.get("authorization") ?? ""
  const accessToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : ""
  if (!accessToken) {
    return NextResponse.json({ error: "You must be logged in to join the call" }, { status: 401 })
  }

  const body = await request.json().catch(() => null)
  const appointmentId = typeof body?.appointmentId === "string" ? body.appointmentId : ""
  if (!appointmentId) {
    return NextResponse.json({ error: "Missing appointment" }, { status: 400 })
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const { data: userData, error: userError } = await supabase.auth.getUser(accessToken)
  if (userError || !userData.user) {
    return NextResponse.json({ error: "Your session has expired. Please log in again." }, { status: 401 })
  }
  const user = userData.user

  const { data: appointment } = await supabase
    .from("appointments")
    .select("id, patient_id, doctor_id, status")
    .eq("id", appointmentId)
    .maybeSingle()

  if (!appointment || (appointment.patient_id !== user.id && appointment.doctor_id !== user.id)) {
    return NextResponse.json({ error: "You do not have access to this call" }, { status: 403 })
  }
  if (appointment.status === "cancelled") {
    return NextResponse.json({ error: "This appointment was cancelled" }, { status: 403 })
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle()

  const token = new AccessToken(apiKey, apiSecret, {
    identity: user.id,
    name: profile?.full_name || "Guest",
    ttl: "2h",
  })
  token.addGrant({
    room: `girum-appointment-${appointment.id}`,
    roomJoin: true,
    canPublish: true,
    canSubscribe: true,
  })

  return NextResponse.json({ token: await token.toJwt(), url: serverUrl })
}