"use client"

import { motion } from "framer-motion"
import { Dna } from "lucide-react"
import { DNA_LABELS, type Movie } from "@/lib/movies"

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

export function Dashboard({ movie }: { movie: Movie }) {
  return (
    <div className="grid gap-6">
      <DnaCard movie={movie} />
    </div>
  )
}
