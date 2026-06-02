"use client"

import { useEffect, useState } from "react"

type Particle = {
  id: number
  left: number
  top: number
  size: number
  delay: number
  duration: number
  opacity: number
}

export function BackgroundEffects() {
  // Generate particles only on the client to avoid SSR hydration mismatch.
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    setParticles(
      Array.from({ length: 28 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2.5 + 1,
        delay: Math.random() * 8,
        duration: Math.random() * 8 + 8,
        opacity: Math.random() * 0.4 + 0.1,
      })),
    )
  }, [])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* soft radial gradients */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[#4f8cff]/10 blur-[120px]" />
      <div className="absolute right-[-12rem] top-1/4 h-[32rem] w-[32rem] rounded-full bg-[#ff6b35]/10 blur-[130px]" />
      <div className="absolute bottom-[-16rem] left-1/3 h-[34rem] w-[34rem] rounded-full bg-[#4f8cff]/8 blur-[140px]" />

      {/* floating particles */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animation: `float-slow ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}

      {/* subtle noise texture */}
      <div
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  )
}
