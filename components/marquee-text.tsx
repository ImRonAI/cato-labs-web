"use client"

import { motion } from "framer-motion"

interface MarqueeTextProps {
  text: string
  className?: string
  speed?: number
}

export function MarqueeText({ text, className = "", speed = 20 }: MarqueeTextProps) {
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-flex"
        animate={{ x: [0, -1920] }}
        transition={{
          duration: speed,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        {[...Array(4)].map((_, i) => (
          <span key={i} className="mx-8">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
