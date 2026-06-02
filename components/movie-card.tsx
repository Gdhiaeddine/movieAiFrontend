"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Star } from "lucide-react"
import { moviePosterSrc, type Recommendation } from "@/lib/movies"

export function MovieCard({ rec, index }: { rec: Recommendation; index: number }) {
  const { movie, match, reason } = rec
  const [src, setSrc] = useState(moviePosterSrc(movie))

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -10 }}
      className="group relative w-full overflow-hidden rounded-2xl border border-border glass transition-shadow hover:shadow-[0_20px_50px_-15px_rgba(255,107,53,0.45)]"
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-white/5">
        <Image
          src={src}
          alt={`${movie.title} poster`}
          fill
          sizes="240px"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          onError={() => setSrc("/placeholder.svg")}
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-[#ff6b35] to-[#ff8c5a] px-2.5 py-1 text-xs font-bold text-[#0a0a0a] shadow-lg">
          {match}% Match
        </span>
      </div>

      {/* Body */}
      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-bold leading-tight">{movie.title}</h3>
          {movie.vote_average != null && (
            <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-foreground">
              <Star className="size-3.5 fill-primary text-primary" />
              {movie.vote_average.toFixed(1)}
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-1">
          {movie.genres.slice(0, 2).map((g) => (
            <span key={g} className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-muted-foreground">
              {g}
            </span>
          ))}
        </div>
        <div className="border-t border-border pt-2">
          <p className="text-[11px] font-semibold text-primary">Why recommended?</p>
          <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-muted-foreground">{reason}</p>
        </div>
      </div>
    </motion.article>
  )
}

