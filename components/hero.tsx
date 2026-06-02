"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Loader2, Search, Sparkles, Wand2 } from "lucide-react"

type HeroProps = {
  onSearch: (query: string) => void
  onSurprise: () => void
  notFound: boolean
  loading?: boolean
  apiError?: string | null
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: [0.21, 0.47, 0.32, 0.98] as const },
  }),
}

export function Hero({ onSearch, onSurprise, notFound, loading, apiError }: HeroProps) {
  const [value, setValue] = useState("")

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (loading) return
    if (value.trim()) onSearch(value.trim())
  }

  return (
    <section id="home" className="relative mx-auto max-w-[1440px] px-6 md:px-8">
      <div className="grid items-center gap-12 py-12 md:py-20 lg:grid-cols-2 lg:gap-8">
        {/* Left */}
        <div className="max-w-xl">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border glass px-4 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <Sparkles className="size-3.5 text-primary" />
            Powered by a machine learning recommendation model
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-balance text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[64px]"
          >
            Find movies similar to your <span className="text-gradient-accent">favorites</span>.
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground"
          >
            Enter a movie name and our AI will instantly recommend similar movies using machine learning.
          </motion.p>

          {/* Search */}
          <motion.form
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            onSubmit={submit}
            className="mt-8"
          >
            <div className="group flex h-[64px] w-full max-w-[550px] items-center gap-3 rounded-[20px] border border-border glass px-5 transition-colors focus-within:border-primary/60 md:h-[72px]">
              <Search className="size-5 shrink-0 text-muted-foreground" />
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Search movie... e.g. Inception"
                aria-label="Search for a movie"
                className="h-full w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground/70"
              />
            </div>
            {notFound && (
              <p className="mt-3 text-sm text-primary">
                We couldn&apos;t find that title in our model — try the exact title from the dataset (e.g. <em>Inception</em>, <em>Interstellar</em>, <em>The Matrix</em>).
              </p>
            )}
            {apiError && (
              <p className="mt-3 text-sm text-red-400">
                {apiError}
              </p>
            )}

            {/* Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                disabled={loading}
                className="flex h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff6b35] to-[#ff8c5a] px-6 text-sm font-semibold text-[#0a0a0a] shadow-lg shadow-primary/25 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Search className="size-4" />
                )}
                {loading ? "Predicting..." : "Find Similar Movies"}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={onSurprise}
                disabled={loading}
                className="flex h-12 items-center gap-2 rounded-xl border border-border glass px-6 text-sm font-semibold text-foreground disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Wand2 className="size-4 text-secondary" />
                Surprise Me
              </motion.button>
            </div>
          </motion.form>
        </div>

        {/* Right — cinematic image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border sm:aspect-[16/12] lg:aspect-[4/5] lg:h-[560px]"
        >
          <Image
            src="/hero-cinematic.png"
            alt="Cinematic portrait lit with dramatic blue light"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-background via-background/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-border bg-background/40 p-4 backdrop-blur-md">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/20 ring-1 ring-primary/40">
              <Sparkles className="size-5 text-primary" />
            </span>
            <div>
              <p className="text-sm font-semibold">AI Recommendation Engine</p>
              <p className="text-xs text-muted-foreground">Trained on genres, themes & cinematic DNA</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
