"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { SplitText } from "./split-text"

export function HeroSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-gold/[0.02] blur-[120px]"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] rounded-full bg-foreground/[0.02] blur-[100px]"
          animate={{
            x: [0, -30, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </div>

      {/* Decorative lines */}
      <div className="absolute inset-0 pointer-events-none">
        <svg className="absolute top-0 left-1/4 h-full w-px" viewBox="0 0 1 100" preserveAspectRatio="none">
          <motion.line
            x1="0.5"
            y1="0"
            x2="0.5"
            y2="100"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-foreground/5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 1 }}
          />
        </svg>
        <svg className="absolute top-0 right-1/4 h-full w-px" viewBox="0 0 1 100" preserveAspectRatio="none">
          <motion.line
            x1="0.5"
            y1="0"
            x2="0.5"
            y2="100"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-foreground/5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 1.2 }}
          />
        </svg>
      </div>

      {/* Main content */}
      <motion.div className="relative z-10 text-center px-6 max-w-[1400px] mx-auto" style={{ y, opacity, scale }}>
        {/* Eyebrow */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-flex items-center gap-4 text-[11px] tracking-[0.4em] uppercase text-foreground/40">
            <span className="w-12 h-px bg-gold/50" />
            Boutique AI Research Lab
            <span className="w-12 h-px bg-gold/50" />
          </span>
        </motion.div>

        {/* Main headline */}
        <h1 className="font-serif text-[clamp(3rem,12vw,11rem)] leading-[0.85] tracking-[-0.03em] mb-8">
          <SplitText className="block text-foreground" delay={0.3}>
            Architecting
          </SplitText>
          <span className="block mt-2">
            <SplitText className="text-gold/90" delay={0.5}>
              Intelligence
            </SplitText>
          </span>
        </h1>

        {/* Subheadline */}
        <motion.p
          className="max-w-xl mx-auto text-foreground/50 text-lg md:text-xl leading-relaxed font-light tracking-wide mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          We craft bespoke AI systems for visionary organizations. Precision engineering meets creative excellence.
        </motion.p>

        {/* CTA Group */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <a
            href="#work"
            className="group relative px-12 py-5 bg-foreground text-background text-sm tracking-[0.2em] uppercase overflow-hidden"
            data-magnetic
          >
            <span className="relative z-10 transition-colors duration-500 group-hover:text-foreground">View Work</span>
            <motion.div
              className="absolute inset-0 bg-gold"
              initial={{ y: "100%" }}
              whileHover={{ y: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            />
          </a>
          <a
            href="#contact"
            className="relative px-12 py-5 border border-foreground/20 text-sm tracking-[0.2em] uppercase text-foreground/70 hover:text-foreground hover:border-foreground/40 transition-all duration-500"
            data-magnetic
          >
            Start a Project
          </a>
        </motion.div>
      </motion.div>

      {/* Bottom decorative element */}
      <motion.div
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="flex flex-col items-center gap-4">
          <motion.div
            className="w-px h-16 bg-gradient-to-b from-gold/50 to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          />
        </div>
      </motion.div>

      {/* Corner accents */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-foreground/10" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r border-t border-foreground/10" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l border-b border-foreground/10" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-foreground/10" />
    </section>
  )
}
