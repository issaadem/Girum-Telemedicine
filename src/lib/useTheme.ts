"use client"
import { useEffect, useState } from "react"

export function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light")

  useEffect(() => {
    const stored = localStorage.getItem("theme")
    const initial = stored === "dark" ? "dark" : "light"
    queueMicrotask(() => setTheme(initial))
    document.documentElement.setAttribute("data-theme", initial)
  }, [])

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light"
    setTheme(next)
    document.documentElement.setAttribute("data-theme", next)
    localStorage.setItem("theme", next)
  }

  return { theme, toggleTheme }
}