"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { supabase } from "@/lib/supabase"
import { Heart, Baby, Brain, Stethoscope, Pill, ShieldCheck, Video, MessageCircle } from "lucide-react"

const specialties = [
  { icon: Heart, label: "Cardiology" },
  { icon: Brain, label: "Neurology" },
  { icon: Baby, label: "Pediatrics" },
  { icon: Stethoscope, label: "General Medicine" },
  { icon: Pill, label: "Dermatology", featured: true },
  { icon: ShieldCheck, label: "Psychiatry" },
]

const caseStudies = [
  {
    name: "Meseret, Debre Berhan",
    quote: "I used to spend a whole day traveling just to see a cardiologist. Now I check in from home every quarter and only travel in when I actually need to.",
  },
  {
    name: "Yonas, Addis Ababa",
    quote: "The Amharic symptom checker helped me figure out I needed a dermatologist, not an emergency room, at eleven at night.",
  },
]

export default function LandingPage() {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null)

  useEffect(() => {
    async function checkAuth() {
      const { data: { user } } = await supabase.auth.getUser()
      setLoggedIn(!!user)
    }
    checkAuth()
  }, [])

  return (
    <div>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12 md:pb-24 text-center">
        <div className="hero-enter">
          <p className="text-accent font-semibold mb-3">Remove Doubts</p>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-4 md:mb-6">
            Free Video Consultation<br />with Ethio Hospital
          </h1>
          <p className="text-sm md:text-base text-ink/60 max-w-xl mx-auto mb-6 md:mb-10">
            24/7 video consultations with real Ethio Hospital specialists.
            AI-guided symptom support in Amharic or English, right from home.
          </p>

          {loggedIn === false && (
            <div className="flex flex-wrap gap-3 md:gap-4 justify-center mb-8 md:mb-14">
              <Link href="/signup" className="btn-animated bg-primary hover:bg-primary-dark text-white px-6 md:px-8 py-3 md:py-3.5 rounded-full font-medium">
                Get Started
              </Link>
              <Link href="/login" className="btn-animated border border-border bg-surface px-6 md:px-8 py-3 md:py-3.5 rounded-full font-medium hover:border-primary">
                Log In
              </Link>
            </div>
          )}
          {loggedIn === true && (
            <div className="flex flex-wrap gap-3 md:gap-4 justify-center mb-8 md:mb-14">
              <Link href="/book" className="btn-animated bg-primary hover:bg-primary-dark text-white px-6 md:px-8 py-3 md:py-3.5 rounded-full font-medium">
                Book an Appointment
              </Link>
              <Link href="/symptom-check" className="btn-animated border border-border bg-surface px-6 md:px-8 py-3 md:py-3.5 rounded-full font-medium hover:border-primary">
                Try Symptom Checker
              </Link>
            </div>
          )}

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 mb-10 md:mb-16">
            {[
              { label: "Doctors", desc: "Book an appointment", href: "/doctors" },
              { label: "Symptom Checker", desc: "AI-guided triage", href: "/symptom-check", featured: true },
              { label: "Voice Checker", desc: "Speak in Amharic", href: "/voice-check" },
              { label: "My Records", desc: "History & prescriptions", href: "/records" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`btn-animated text-left px-4 py-3 sm:px-6 sm:py-4 rounded-2xl w-full sm:w-48 ${
                  item.featured ? "bg-peach" : "bg-tile"
                }`}
              >
                <p className="font-semibold text-sm">{item.label}</p>
                <p className="text-xs text-ink/50">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="card p-6 relative">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark" />
              <div className="text-left">
                <p className="font-semibold text-sm">Dr. Hanna Girma</p>
                <p className="text-xs text-ink/50">Neurology &middot; Ethio Hospital</p>
              </div>
              <span className="ml-auto flex items-center gap-1.5 text-xs text-primary font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                Live
              </span>
            </div>
            <div className="h-44 md:h-64 rounded-2xl bg-tile flex items-center justify-center">
              <Video className="w-12 h-12 text-primary/30" />
            </div>
          </div>

          <div className="hidden md:block absolute -left-10 top-8 card p-4 w-48">
            <div className="flex items-center gap-2 mb-1">
              <MessageCircle className="w-4 h-4 text-accent" />
              <p className="font-semibold text-sm">Symptom Checker</p>
            </div>
            <p className="text-xs text-ink/50">Free for every patient</p>
          </div>

          <div className="hidden md:block absolute -right-8 bottom-10 card p-4 w-48">
            <p className="font-semibold text-sm">24/7 Service</p>
            <p className="text-xs text-ink/50">Book any time, day or night</p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-20 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 md:mb-3">Consult Ethio Specialists Online</h2>
        <p className="text-sm md:text-base text-ink/60 mb-8 md:mb-12">Private video consultations with verified Ethio Hospital doctors</p>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-4 mb-8 md:mb-10">
          {specialties.map((s) => (
            <div
              key={s.label}
              className={`card p-4 sm:p-6 w-full sm:w-40 flex flex-col items-center gap-2 sm:gap-3 ${s.featured ? "border-accent" : ""}`}
            >
              <span className="w-12 h-12 rounded-full bg-tile flex items-center justify-center">
                <s.icon className="w-6 h-6 text-primary" />
              </span>
              <p className="font-semibold text-sm text-center">{s.label}</p>
              {s.featured && (
                <Link href="/doctors" className="text-xs bg-peach text-accent-dark px-3 py-1 rounded-full font-medium">
                  Consult Now
                </Link>
              )}
            </div>
          ))}
        </div>
        <Link href="/doctors" className="btn-animated inline-block bg-primary hover:bg-primary-dark text-white px-6 md:px-8 py-3 md:py-3.5 rounded-full font-medium">
          See All Specialties
        </Link>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-20 grid md:grid-cols-2 gap-6 md:gap-12 items-center">
        <div className="card h-40 md:h-72 flex items-center justify-center">
          <Stethoscope className="w-16 h-16 text-primary/25" />
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Book Your Nearest Specialty</h2>
          <p className="text-ink/60 mb-8">
            Pick a specialty and a time slot, pay securely, and meet your Ethio Hospital
            doctor by video. Simple, guided booking from start to finish.
          </p>
          <Link href="/book" className="btn-animated inline-block bg-primary hover:bg-primary-dark text-white px-6 md:px-8 py-3 md:py-3.5 rounded-full font-medium">
            Book Now
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-20 grid md:grid-cols-2 gap-6 md:gap-12 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Instant AI Symptom Guidance</h2>
          <p className="text-ink/60 mb-8">
            Describe how you feel, in Amharic or English, by text or by voice, and get
            guided toward the right specialty or urgent in-person care in minutes.
          </p>
          <Link href="/symptom-check" className="btn-animated inline-block bg-primary hover:bg-primary-dark text-white px-6 md:px-8 py-3 md:py-3.5 rounded-full font-medium">
            Try Symptom Checker
          </Link>
        </div>
        <div className="order-1 md:order-2 card h-40 md:h-72 flex items-center justify-center">
          <MessageCircle className="w-16 h-16 text-primary/25" />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="bg-peach rounded-3xl p-6 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="inline-block bg-surface text-sm font-medium px-4 py-1.5 rounded-full mb-4">Ethio Care Plus</span>
            <h2 className="text-2xl md:text-3xl font-bold max-w-md">Priority Booking for Frequent Patients</h2>
          </div>
          <Link href="/signup" className="btn-animated bg-primary hover:bg-primary-dark text-white px-6 md:px-8 py-3 md:py-3.5 rounded-full font-medium whitespace-nowrap">
            Learn More
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-20">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-2 md:mb-3">How Patients Might Use Ethio Telemedicine</h2>
        <p className="text-ink/60 text-center mb-12 text-sm">Illustrative scenarios, not real patient testimonials.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {caseStudies.map((c) => (
            <div key={c.name} className="card p-5 md:p-8">
              <p className="text-ink/80 italic mb-6">&ldquo;{c.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent" />
                <p className="font-semibold text-sm">{c.name}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}