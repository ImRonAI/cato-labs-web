"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import { motion, useInView } from "framer-motion"

const stats = [
  { value: "7+", label: "Years" },
  { value: "120+", label: "Projects" },
  { value: "98%", label: "Retention" },
  { value: "40+", label: "Awards" },
]

const principles = [
  {
    title: "Precision",
    description: "Every solution engineered with meticulous attention. We measure twice, cut once.",
  },
  {
    title: "Transparency",
    description: "No black boxes. Explainable AI and clear communication at every stage.",
  },
  {
    title: "Impact",
    description: "Optimized for real-world results, not theoretical benchmarks. Your success is our metric.",
  },
]

function ScrollSnapCard({
  principle,
  index,
  isActive,
  isPast,
}: {
  principle: (typeof principles)[0]
  index: number
  isActive: boolean
  isPast: boolean
}) {
  const [showBack, setShowBack] = useState(false)
  const offset = index * 24

  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    let flipTimer: NodeJS.Timeout | null = null

    if (isActive) {
      flipTimer = setTimeout(() => {
        if (mountedRef.current) {
          setShowBack(true)
        }
      }, 400)
    } else {
      setShowBack(false)
    }

    return () => {
      if (flipTimer) {
        clearTimeout(flipTimer)
      }
    }
  }, [isActive])

  const shouldShow = isActive || isPast

  return (
    <motion.div
      className="relative"
      style={{
        marginLeft: offset,
        zIndex: 10 - index,
      }}
      initial={{ opacity: 0, x: -120, y: 60 }}
      animate={{
        opacity: shouldShow ? 1 : 0,
        x: shouldShow ? 0 : -120,
        y: shouldShow ? 0 : 60,
      }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        delay: isActive && !isPast ? 0.1 : 0,
      }}
    >
      {/* Ambient glow when flipped */}
      <motion.div
        className="absolute -inset-4 rounded-lg bg-gold/20 blur-2xl pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: showBack && isActive ? 0.6 : 0 }}
        transition={{ duration: 0.5 }}
      />

      {/* The slab container with perspective */}
      <div className="relative" style={{ perspective: "1500px", perspectiveOrigin: "center center" }}>
        <motion.div
          className="relative"
          style={{ transformStyle: "preserve-3d" }}
          animate={{
            rotateY: showBack ? 180 : 0,
            scale: showBack && isActive ? 1.02 : 1,
            z: showBack ? 80 : 0,
          }}
          transition={{
            rotateY: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
            z: { duration: 0.5 },
          }}
        >
          {/* Front face - the slab with title */}
          <div
            className="relative bg-background border border-foreground/10"
            style={{
              backfaceVisibility: "hidden",
              boxShadow: "4px 4px 0 rgba(0,0,0,0.2), 8px 8px 24px rgba(0,0,0,0.15)",
            }}
          >
            <div className="px-6 py-5 md:px-8 md:py-6 flex items-center justify-between gap-8">
              <h3 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-foreground tracking-tight">
                {principle.title}
              </h3>
              <span className="text-foreground/20 font-mono text-xs tracking-widest">0{index + 1}</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-foreground/5 via-foreground/10 to-foreground/5" />
          </div>

          {/* Back face - description revealed on flip */}
          <div
            className="absolute inset-0 bg-secondary border border-gold/30 px-6 py-5 md:px-8 md:py-6 flex items-center"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              boxShadow: "inset 0 0 60px rgba(0,0,0,0.3), 4px 4px 0 rgba(0,0,0,0.2), 0 0 40px rgba(212,175,55,0.1)",
            }}
          >
            <p className="text-gold text-sm md:text-base lg:text-lg leading-relaxed max-w-xl">
              {principle.description}
            </p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export function AboutSection() {
  const containerRef = useRef(null)
  const statsRef = useRef(null)
  const headerRef = useRef(null)

  const scrollSectionRefs = useRef<(HTMLDivElement | null)[]>([])
  const [activeCardIndex, setActiveCardIndex] = useState(-1)
  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set())

  const mountedRef = useRef(true)

  const statsInView = useInView(statsRef, { once: true, margin: "-100px" })
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" })

  const handleCardActivation = useCallback((index: number) => {
    if (!mountedRef.current) return
    setActiveCardIndex(index)
    setRevealedCards((prev) => new Set([...prev, index]))
  }, [])

  useEffect(() => {
    mountedRef.current = true
    const observers: IntersectionObserver[] = []
    const currentRefs = scrollSectionRefs.current

    currentRefs.forEach((ref, index) => {
      if (!ref) return

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
              handleCardActivation(index)
            }
          })
        },
        {
          threshold: [0.6],
          rootMargin: "-10% 0px -10% 0px",
        },
      )

      observer.observe(ref)
      observers.push(observer)
    })

    return () => {
      mountedRef.current = false
      observers.forEach((obs) => obs.disconnect())
    }
  }, [handleCardActivation])

  return (
    <section id="about" ref={containerRef} className="relative overflow-hidden">
      {/* Header section with normal scroll */}
      <div className="py-24 md:py-32 px-6 md:px-12 max-w-[1800px] mx-auto">
        {/* The Statement - Monumental */}
        <div ref={headerRef} className="mb-20 md:mb-28">
          <motion.span
            className="text-[10px] tracking-[0.5em] uppercase text-gold/70 mb-8 block"
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            Our Philosophy
          </motion.span>

          {/* Hero statement as single monumental block */}
          <div className="relative">
            <motion.h2
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground leading-[1.1] tracking-tight"
              initial={{ opacity: 0, y: 40 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Artificial Intelligence
            </motion.h2>

            {/* "with" as the bridge */}
            <motion.div
              className="flex items-center gap-4 md:gap-6 my-3 md:my-4"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={headerInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{ transformOrigin: "left" }}
            >
              <div className="h-px bg-gold/40 flex-1 max-w-[60px] md:max-w-[100px]" />
              <span className="text-[11px] md:text-xs tracking-[0.4em] uppercase text-gold">with</span>
              <div className="h-px bg-gold/40 flex-1 max-w-[60px] md:max-w-[100px]" />
            </motion.div>

            <motion.h2
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground/30 leading-[1.1] tracking-tight"
              initial={{ opacity: 0, y: 40 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Genuine Connection
            </motion.h2>

            {/* Signature line */}
            <motion.div
              className="mt-8 md:mt-12 flex items-end gap-4"
              initial={{ opacity: 0 }}
              animate={headerInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="h-px bg-foreground/20 w-16 md:w-24" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/30">Est. 2018</span>
            </motion.div>
          </div>
        </div>

        {/* Description text */}
        <motion.div
          className="max-w-2xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-foreground/50 text-sm md:text-base leading-relaxed mb-6">
            Cato Labs was founded on a simple premise: AI should amplify human potential, not replace it. We're a
            collective of researchers, engineers, and strategists united by a passion for building technology that
            matters.
          </p>
          <p className="text-foreground/50 text-sm md:text-base leading-relaxed">
            Based in San Francisco with a global client base, we partner with organizations that share our commitment to
            responsible innovation.
          </p>
        </motion.div>
      </div>

      <div
        className="relative"
        style={{
          scrollSnapType: "y mandatory",
        }}
      >
        {/* Scroll snap sections - each card gets its own full viewport section */}
        {principles.map((principle, index) => (
          <div
            key={principle.title}
            ref={(el) => {
              scrollSectionRefs.current[index] = el
            }}
            className="min-h-screen flex items-center justify-center px-6 md:px-12"
            style={{
              scrollSnapAlign: "start",
              scrollSnapStop: "always",
            }}
          >
            <div className="w-full max-w-[1800px]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
                {/* Left side - Card counter and hint */}
                <div className="lg:col-span-4 flex flex-col justify-center items-start">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: activeCardIndex === index ? 1 : 0.3 }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className="font-mono text-8xl md:text-9xl block leading-none text-zinc-800">
                      0{index + 1}
                    </span>
                    <div className="mt-4 flex items-center gap-3">
                      {principles.map((_, i) => (
                        <motion.div
                          key={i}
                          className="h-1 rounded-full"
                          initial={{ width: 8 }}
                          animate={{
                            width: i === activeCardIndex ? 32 : 8,
                            backgroundColor: i === activeCardIndex ? "rgb(212 175 55)" : "rgb(212 175 55 / 0.2)",
                          }}
                          transition={{ duration: 0.4 }}
                        />
                      ))}
                    </div>
                    <motion.p
                      className="text-[10px] tracking-[0.3em] uppercase text-foreground/30 mt-6"
                      animate={{ opacity: activeCardIndex === index ? 1 : 0 }}
                    >
                      {index < principles.length - 1 ? "Scroll to continue" : "Final principle"}
                    </motion.p>
                  </motion.div>
                </div>

                {/* Right side - The card */}
                <div className="lg:col-span-8">
                  <ScrollSnapCard
                    principle={principle}
                    index={index}
                    isActive={activeCardIndex === index}
                    isPast={revealedCards.has(index)}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats section */}
      <div className="py-24 md:py-32 px-6 md:px-12 max-w-[1800px] mx-auto">
        <motion.div
          ref={statsRef}
          className="flex flex-wrap justify-center md:justify-end gap-8 md:gap-12 pt-12 border-t border-foreground/5"
          initial={{ opacity: 0 }}
          animate={statsInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <span className="font-mono text-2xl md:text-3xl text-foreground/70 block">{stat.value}</span>
              <span className="text-[9px] tracking-[0.2em] uppercase text-foreground/30">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
