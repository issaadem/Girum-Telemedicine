"use client"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

export function useRequireRole(allowedRoles: string[]) {
  const [allowed, setAllowed] = useState(false)
  const router = useRouter()

  useEffect(() => {
    async function check() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push("/login")
        return
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single()

      if (!profile || !allowedRoles.includes(profile.role)) {
        router.push("/")
        return
      }
      setAllowed(true)
    }
    check()
    // Intentionally run once on mount only. allowedRoles is typically passed as a
    // fresh array literal each render (e.g. useRequireRole(["doctor"])), so including
    // it here would cause an infinite loop; router is stable across renders in Next.js.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return allowed
}