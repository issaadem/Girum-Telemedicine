"use client"
import { useState } from "react"

interface Message {
  role: "user" | "model"
  parts: { text: string }[]
}

export default function SymptomCheckPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage: Message = { role: "user", parts: [{ text: input }] }
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInput("")
    setLoading(true)

    try {
      const res = await fetch("/api/symptom-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input, history: messages }),
      })
      if (!res.ok) {
        setMessages([...newMessages, { role: "model", parts: [{ text: "Sorry, I am having trouble responding right now. Please try again in a moment." }] }])
        setLoading(false)
        return
      }
      const data = await res.json()
      setMessages([...newMessages, { role: "model", parts: [{ text: data.reply }] }])
    } catch {
      setMessages([...newMessages, { role: "model", parts: [{ text: "Sorry, something went wrong. Please try again." }] }])
    }
    setLoading(false)
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4 md:py-8 flex flex-col h-[calc(100dvh-3.75rem)] md:h-screen">
      <h1 className="text-2xl font-bold mb-1">Symptom Checker</h1>
      <p className="text-ink/60 text-sm mb-4">Describe how you&apos;re feeling, in Amharic or English.</p>
      <div className="card flex-1 overflow-y-auto p-5 space-y-3 mb-4">
        {messages.length === 0 && (
          <p className="text-ink/50 text-sm">Type a message below to begin.</p>
        )}
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-3 rounded-2xl max-w-[80%] text-sm ${
              msg.role === "user" ? "bg-primary text-white ml-auto" : "bg-bg text-ink"
            }`}
          >
            {msg.parts[0].text}
          </div>
        ))}
        {loading && <div className="bg-bg text-ink p-3 rounded-2xl max-w-[80%] text-sm">Typing...</div>}
      </div>
      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your symptoms..."
          className="flex-1 border border-border rounded-full px-4 py-3 focus:outline-none focus:border-primary transition-colors"
        />
        <button type="submit" disabled={loading} className="btn-animated bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-full font-medium">
          Send
        </button>
      </form>
    </div>
  )
}