"use client"
import { useAuth } from "@/components/AuthProvider"
import LandingPage from "@/components/LandingPage"
import RoleDashboard from "@/components/RoleDashboard"

export default function HomePage() {
  const { role } = useAuth()
  if (role) return <RoleDashboard />
  return <LandingPage />
}