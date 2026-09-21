"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { supabase } from "@/lib/supabase"

export default function HomePage() {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null)

  useEffect(() => {
    async function checkAuth() {
      const { data: { user } } = await supabase.auth.getUser()
      setLoggedIn(!!user)
    }
    checkAuth()
  }, [])

  return (
    <div className="max-w-2xl mx-auto p-8 text-center mt-12">
      <h1 className="text-3xl font-bold mb-4">Girum Hospital Telemedicine</h1>
      <p className="text-gray-600 mb-8">
        Connect with Girum Hospital&apos;s doctors from anywhere  book appointments,
        talk to specialists over video, and get AI-powered symptom guidance in
        Amharic or English.
      </p>
      {loggedIn === false && (
        <div className="flex gap-4 justify-center">
          <Link href="/signup" className="bg-blue-600 text-white px-6 py-3 rounded">
            Sign Up
          </Link>
          <Link href="/login" className="border px-6 py-3 rounded">
            Log In
          </Link>
        </div>
      )}
      {loggedIn === true && (
        <div className="flex gap-4 justify-center">
          <Link href="/doctors" className="bg-blue-600 text-white px-6 py-3 rounded">
            Browse Doctors
          </Link>
          <Link href="/symptom-check" className="border px-6 py-3 rounded">
            Try Symptom Checker
          </Link>
        </div>
      )}
    </div>
  )
}