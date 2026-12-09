"use client"
import { Sun, Moon } from "lucide-react"
import { useTheme } from "@/lib/useTheme"

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="btn-animated w-10 h-10 flex items-center justify-center rounded-full bg-tile hover:bg-border"
    >
      {theme === "light" ? <Moon className="w-4.5 h-4.5 text-primary" /> : <Sun className="w-4.5 h-4.5 text-accent" />}
    </button>
  )
}