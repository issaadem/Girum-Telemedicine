import Link from "next/link"
import ThemeToggle from "@/components/ThemeToggle"

export default function NavBar() {
  return (
    <header className="px-6 pt-6">
      <nav className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-y-3 gap-x-6">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="w-8 h-8 rounded-full bg-primary shrink-0" />
          <span className="font-serif font-bold text-lg tracking-tight whitespace-nowrap">Girum Telemedicine</span>
        </Link>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link href="/login" className="hover:text-primary transition-colors whitespace-nowrap">Log In</Link>
          <ThemeToggle />
          <Link
            href="/signup"
            className="btn-animated bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full font-medium whitespace-nowrap"
          >
            Sign Up
          </Link>
        </div>
      </nav>
    </header>
  )
}