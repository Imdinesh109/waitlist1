"use client"

import type React from "react"

interface Card6Props {
  children: React.ReactNode
  className?: string
}

export default function Card6({ children, className = "" }: Card6Props) {
  return (
    <div
      className={`relative group ${className}`}
      style={{
        perspective: "1000px",
      }}
    >
      {/* Animated gradient border effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-white/20 via-white/10 to-white/20 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>

      {/* Glass morphism card */}
      <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl">
        {/* Subtle noise texture overlay */}
        <div
          className="absolute inset-0 rounded-2xl"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' seed='2' /%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noiseFilter)' opacity='0.03'/%3E%3C/svg%3E")`,
            pointerEvents: "none",
          }}
        ></div>

        {/* Content */}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  )
}
