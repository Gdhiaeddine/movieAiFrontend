"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import {
  BrainCircuit,
  Calendar,
  ChevronRight,
  Clapperboard,
  Drama,
  Film,
  Palette,
  Smile,
  Sparkles,
  Star,
  Tags,
} from "lucide-react"
import { type Movie, type Recommendation, moviePosterSrc } from "@/lib/movies"
import { MovieCard } from "@/components/movie-card"
import { Dashboard } from "@/components/dashboard"

const FACTORS = [
  { label: "Story", icon: Film },
  { label: "Genre", icon: Clapperboard },
  { label: "Mood", icon: Smile },
  { label: "Themes", icon: Tags },
  { label: "Style", icon: Palette },
]

type Props = {
  movie: Movie
  recommendations: Recommendation[]
}

export function ResultsSection({ movie, recommendations }: Props) {
  const [posterSrc, setPosterSrc] = useState(moviePosterSrc(movie))

  useEffect(() => {
    setPosterSrc(moviePosterSrc(movie))
  }, [movie])

  return (
    <section id="search" className="mx-auto max-w-[1440px] px-6 pb-24 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-border glass p-6 md:p-10"
      >
        {/* Header */}
        <div className="mb-8 flex items-center gap-2 text-2xl font-bold md:text-[32px]">
          <Sparkles className="size-6 text-primary" />
          <h2>
            Results for: <span className="text-primary">{movie.title}</span>
          </h2>
        </div>

        {/* Details + AI analysis */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left: details */}
          <div className="flex gap-5">
            <div className="relative h-[270px] w-[180px] shrink-0 overflow-hidden rounded-2xl border border-border bg-white/5">
              <Image
                src={posterSrc}
                alt={`${movie.title} poster`}
                fill
                sizes="180px"
                className="object-cover"
                onError={() => setPosterSrc("/placeholder.svg")}
                unoptimized
              />
            </div>
            <div className="min-w-0">
              <h3 className="text-xl font-bold">{movie.title}</h3>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
                {movie.vote_average != null && (
                  <span className="flex items-center gap-1 font-semibold">
                    <Star className="size-4 fill-primary text-primary" />
                    {movie.vote_average.toFixed(1)}
                  </span>
                )}
                {movie.original_language && (
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <Calendar className="size-4" />
                    {movie.original_language.toUpperCase()}
                  </span>
                )}
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {movie.genres.slice(0, 5).map((g) => (
                  <span
                    key={g}
                    className="rounded-md border border-border bg-white/5 px-2 py-0.5 text-xs text-muted-foreground"
                  >
                    {g}
                  </span>
                ))}
              </div>
              {movie.overview && (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground line-clamp-6">
                  {movie.overview}
                </p>
              )}
            </div>
          </div>

          {/* Right: AI analysis */}
          <div className="rounded-2xl border border-border bg-white/[0.02] p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
                <BrainCircuit className="size-4.5 text-primary" />
              </span>
              <h3 className="text-lg font-bold">AI Analysis</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {movie.keywords.slice(0, 10).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border glass px-3 py-1 text-xs font-medium text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Recommendation factors */}
            <div className="mt-7">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Recommendation factors
              </p>
              <div className="relative flex items-center justify-between">
                <div className="absolute left-5 right-5 top-5 h-px bg-gradient-to-r from-primary/40 via-border to-secondary/40" />
                {FACTORS.map((f) => (
                  <div key={f.label} className="relative z-10 flex flex-col items-center gap-2">
                    <span className="flex size-10 items-center justify-center rounded-full border border-border bg-surface">
                      <f.icon className="size-4.5 text-primary" />
                    </span>
                    <span className="text-[11px] text-muted-foreground">{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Recommended movies */}
      <div className="mt-12" id="trending">
        <div className="mb-6 flex items-center gap-2 text-2xl font-bold md:text-[32px]">
          <Drama className="size-6 text-primary" />
          <h2>Recommended Similar Movies</h2>
        </div>

        {recommendations.length === 0 ? (
          <p className="text-sm text-muted-foreground">No recommendations available.</p>
        ) : (
          <div className="grid grid-cols-2 gap-5 pb-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {recommendations.slice(0, 5).map((rec, i) => (
              <MovieCard key={rec.movie.id} rec={rec} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* Bottom dashboard */}
      <div className="mt-14" id="watchlist">
        <Dashboard movie={movie} />
      </div>
    </section>
  )
}
