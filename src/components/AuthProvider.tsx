"use client"
import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { supabase } from "@/lib/supabase"

export type Role = "patient" | "doctor" | "admin"

interface AuthState {
  loading: boolean
  userId: string | null
  role: Role | null
  fullName: string | null
}

const initialState: AuthState = { loading: true, userId: null, role: null, fullName: null }

const AuthContext = createContext<AuthState>(initialState)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(initialState)

  useEffect(() => {
    let active = true

    async function load(userId: string | null) {
      if (!userId) {
        if (active) setState({ loading: false, userId: null, role: null, fullName: null })
        return
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("role, full_name")
        .eq("id", userId)
        .single()
      if (!active) return
      setState({
        loading: false,
        userId,
        role: (profile?.role as Role) || null,
        fullName: profile?.full_name ?? null,
      })
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const userId = session?.user?.id ?? null
      setState((prev) => (userId && prev.userId !== userId ? { ...prev, loading: true } : prev))
      setTimeout(() => load(userId), 0)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}