"use client"

import { useCallback, useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { BackgroundEffects } from "@/components/background-effects"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ResultsSection } from "@/components/results-section"
import {
  ApiError,
  recommendByTitle,
  recommendRandom,
  getHealth,
} from "@/lib/api"
import type { Movie, Recommendation } from "@/lib/movies"

const INITIAL_TITLE = "Inception"

export default function Page() {
  const [source, setSource] = useState<Movie | null>(null)
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [apiError, setApiError] = useState<string | null>(null)
  const [moviesCount, setMoviesCount] = useState<number | null>(null)

  const scrollToResults = useCallback(() => {
    requestAnimationFrame(() => {
      document.getElementById("search")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    })
  }, [])

  // Initial load: pull health + a default movie recommendation.
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const [health, initial] = await Promise.all([
          getHealth().catch(() => null),
          recommendByTitle(INITIAL_TITLE, 5),
        ])
        if (cancelled) return
        if (health) setMoviesCount(health.movies_count)
        setSource(initial.source)
        setRecommendations(initial.recommendations)
        setApiError(null)
      } catch (err) {
        if (cancelled) return
        const msg =
          err instanceof ApiError
            ? err.message
            : "Cannot reach the recommendation API. Is the backend running on port 8000?"
        setApiError(msg)
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const handleSearch = useCallback(
    async (query: string) => {
      setLoading(true)
      setNotFound(false)
      setApiError(null)
      try {
        const data = await recommendByTitle(query, 5)
        setSource(data.source)
        setRecommendations(data.recommendations)
        scrollToResults()
      } catch (err) {
        if (err instanceof ApiError && err.status === 404) {
          setNotFound(true)
        } else {
          setApiError(
            err instanceof ApiError
              ? err.message
              : "Recommendation request failed.",
          )
        }
      } finally {
        setLoading(false)
      }
    },
    [scrollToResults],
  )

  const handleSurprise = useCallback(async () => {
    setLoading(true)
    setNotFound(false)
    setApiError(null)
    try {
      const data = await recommendRandom(5)
      setSource(data.source)
      setRecommendations(data.recommendations)
      scrollToResults()
    } catch (err) {
      setApiError(
        err instanceof ApiError ? err.message : "Could not load a random movie.",
      )
    } finally {
      setLoading(false)
    }
  }, [scrollToResults])

  return (
    <>
      <BackgroundEffects />
      <Navbar />
      <main>
        <Hero
          onSearch={handleSearch}
          onSurprise={handleSurprise}
          notFound={notFound}
          loading={loading}
          apiError={apiError}
        />

        <AnimatePresence mode="wait">
          {source && (
            <motion.div
              key={source.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ResultsSection
                movie={source}
                recommendations={recommendations}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* About */}
        <section id="about" className="border-t border-border">
          <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-8">
            <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
              <div>
                <h2 className="text-2xl font-bold md:text-[32px]">About MovieAI</h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  MovieAI uses a content-based machine learning recommendation model that analyzes each
                  film&apos;s genres, narrative themes, mood and cinematic DNA to surface titles you&apos;ll
                  genuinely love. Search any movie and get instant, explainable recommendations with match
                  scores.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4 self-center">
                {[
                  {
                    value: moviesCount ? `${moviesCount.toLocaleString()}+` : "—",
                    label: "Films analyzed",
                  },
                  { value: "6", label: "DNA dimensions" },
                  { value: "AI", label: "Match scoring" },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-border glass p-4 text-center">
                    <p className="text-2xl font-extrabold text-primary">{s.value}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-12 text-center text-xs text-muted-foreground">
              Movie<span className="text-primary">AI</span> — A premium AI movie recommendation experience.
            </p>
          </div>
        </section>
      </main>
    </>
  )
}
