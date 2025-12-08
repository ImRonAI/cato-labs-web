"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

interface RevealImageProps {
  src: string
  alt: string
  className?: string
  aspectRatio?: string
}

export function RevealImage({ src, alt, className = "", aspectRatio = "aspect-[4/3]" }: RevealImageProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <div ref={ref} className={`relative overflow-hidden ${aspectRatio} ${className}`}>
      <motion.div
        className="absolute inset-0 bg-gold z-10"
        initial={{ scaleX: 1 }}
        animate={isInView ? { scaleX: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{ transformOrigin: "right" }}
      />
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.3 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <Image src={src || "/placeholder.svg"} alt={alt} fill className="object-cover" />
      </motion.div>
    </div>
  )
}
