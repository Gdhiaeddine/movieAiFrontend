"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Dna, Plus, Send, Tv } from "lucide-react"
import { DNA_LABELS, STREAMING, type Movie } from "@/lib/movies"

function DnaCard({ movie }: { movie: Movie }) {
  return (
    <div className="rounded-2xl border border-border glass p-6">
      <div className="mb-5 flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
          <Dna className="size-4.5 text-primary" />
        </span>
        <h3 className="text-lg font-bold">Cinematic DNA</h3>
      </div>
      <div className="space-y-4">
        {DNA_LABELS.map((d, i) => {
          const value = movie.dna[d.key]
          return (
            <div key={d.key}>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{d.label}</span>
                <span className="font-semibold text-foreground">{value}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${value}%` }}
                  transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-[#ff6b35] to-[#ff8c5a]"
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function MoodCard({ movie }: { movie: Movie }) {
  const [message, setMessage] = useState("")
  const fallback = ["Cinematic", "Engaging", "Memorable"]
  const moods = [...new Set([...(movie.moods ?? []), ...fallback])].slice(0, 6)

  return (
    <div className="flex flex-col rounded-2xl border border-border glass p-6">
      <h3 className="mb-5 text-lg font-bold">Similar by Mood</h3>
      <div className="flex flex-wrap gap-2">
        {moods.map((mood) => (
          <button
            key={mood}
            className="rounded-full border border-border bg-white/5 px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-all hover:border-primary/50 hover:text-foreground hover:shadow-[0_0_18px_-4px_rgba(255,107,53,0.6)]"
          >
            {mood}
          </button>
        ))}
      </div>

      <div className="mt-auto pt-6">
        <p className="mb-2 text-xs font-semibold text-muted-foreground">Ask the AI</p>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setMessage("")
          }}
          className="flex items-center gap-2 rounded-xl border border-border bg-white/5 p-1.5 pl-4 focus-within:border-primary/50"
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask AI for recommendations..."
            aria-label="Ask AI for recommendations"
            className="h-9 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
          />
          <button
            type="submit"
            aria-label="Send"
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-[#ff6b35] to-[#ff8c5a] text-[#0a0a0a]"
          >
            <Send className="size-4" />
          </button>
        </form>
      </div>
    </div>
  )
}

function WatchCard() {
  return (
    <div className="flex flex-col rounded-2xl border border-border glass p-6">
      <div className="mb-5 flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-lg bg-secondary/15 ring-1 ring-secondary/30">
          <Tv className="size-4.5 text-secondary" />
        </span>
        <h3 className="text-lg font-bold">Where to Watch</h3>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {STREAMING.map((platform) => (
          <motion.button
            key={platform}
            whileHover={{ scale: 1.05 }}
            className="flex h-20 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-white/5 text-center"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#4f8cff]/30 to-[#ff6b35]/20 text-xs font-bold">
              {platform.charAt(0)}
            </span>
            <span className="text-xs font-medium text-muted-foreground">{platform}</span>
          </motion.button>
        ))}
      </div>

      <div className="mt-auto pt-6">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff6b35] to-[#ff8c5a] text-sm font-semibold text-[#0a0a0a] shadow-lg shadow-primary/25"
        >
          <Plus className="size-4" />
          Add to Watchlist
        </motion.button>
      </div>
    </div>
  )
}

export function Dashboard({ movie }: { movie: Movie }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <DnaCard movie={movie} />
      <MoodCard movie={movie} />
      <WatchCard />
    </div>
  )
}
