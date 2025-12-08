"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface GlowingBorderProps {
  children: ReactNode
  className?: string
}

export function GlowingBorder({ children, className = "" }: GlowingBorderProps) {
  return (
    <div className={`relative group ${className}`}>
      {/* Animated border */}
      <motion.div
        className="absolute -inset-px bg-gradient-to-r from-gold/0 via-gold/50 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        style={{
          backgroundSize: "200% 100%",
        }}
      />

      {/* Content container */}
      <div className="relative bg-background">{children}</div>
    </div>
  )
}
