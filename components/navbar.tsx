"use client"

import { useState } from "react"
import { Clapperboard, Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const LINKS = ["Home", "Search", "Trending", "About"]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-6 md:h-[90px] md:px-8">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 ring-1 ring-primary/30">
              <Clapperboard className="size-5 text-primary" />
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              Movie<span className="text-primary">AI</span>
            </span>
          </a>

          {/* Center nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="group relative text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link}
                <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="flex size-10 items-center justify-center rounded-full glass md:hidden"
            >
              {open ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-border bg-surface/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-[1440px] flex-col px-6 py-3">
              {LINKS.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
