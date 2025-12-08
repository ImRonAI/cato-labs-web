"use client"

import { useRef, useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"

const industries = [
  {
    id: "healthcare",
    name: "Healthcare",
    subtitle: "& Life Sciences",
    description:
      "Revolutionizing patient care with predictive diagnostics, drug discovery acceleration, and personalized treatment pathways powered by advanced AI models.",
    video: "/healthcare-ai-medical-technology-dark-aesthetic.jpg",
    color: "#4ECDC4",
  },
  {
    id: "finance",
    name: "Financial",
    subtitle: "Services",
    description:
      "Transforming risk assessment, fraud detection, and algorithmic trading with real-time AI systems that process millions of transactions with precision.",
    video: "/financial-technology-ai-trading-dark-aesthetic.jpg",
    color: "#FFD93D",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    subtitle: "& SaaS",
    description:
      "Embedding intelligence into business operations—from automated workflows to predictive analytics that drive strategic decision-making.",
    video: "/enterprise-software-ai-technology-dark-aesthetic.jpg",
    color: "#6C5CE7",
  },
  {
    id: "retail",
    name: "Retail",
    subtitle: "& E-commerce",
    description:
      "Crafting hyper-personalized shopping experiences with recommendation engines, dynamic pricing, and inventory optimization at scale.",
    video: "/retail-ecommerce-ai-technology-dark-aesthetic.jpg",
    color: "#FF6B6B",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    subtitle: "& Logistics",
    description:
      "Optimizing supply chains and production lines with predictive maintenance, quality control vision systems, and autonomous logistics.",
    video: "/manufacturing-robotics-ai-technology-dark-aestheti.jpg",
    color: "#A8E6CF",
  },
  {
    id: "media",
    name: "Media",
    subtitle: "& Entertainment",
    description:
      "Powering content personalization, generative creative tools, and audience analytics that redefine how stories reach their viewers.",
    video: "/media-entertainment-ai-technology-dark-aesthetic.jpg",
    color: "#DDA0DD",
  },
]

function BookSpine({
  industry,
  index,
  isActive,
  isFocused,
  onClick,
  onFocus,
}: {
  industry: (typeof industries)[0]
  index: number
  isActive: boolean
  isFocused: boolean
  onClick: () => void
  onFocus: () => void
}) {
  return (
    <motion.button
      className="relative h-[320px] md:h-[400px] flex-shrink-0 group outline-none"
      style={{ width: "60px", perspective: "1000px" }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      onMouseEnter={onFocus}
      onFocus={onFocus}
      aria-label={`View ${industry.name} ${industry.subtitle} industry`}
    >
      {/* Book spine body */}
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{
          rotateY: isFocused ? -8 : 0,
          z: isFocused ? 20 : 0,
          scale: isFocused ? 1.02 : 1,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Spine face */}
        <div
          className="absolute inset-0 rounded-r-sm overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${industry.color}15 0%, ${industry.color}05 50%, transparent 100%)`,
            borderLeft: `3px solid ${industry.color}40`,
            boxShadow: isFocused
              ? `4px 0 20px ${industry.color}30, inset -2px 0 8px ${industry.color}10`
              : "2px 0 8px rgba(0,0,0,0.3), inset -1px 0 4px rgba(255,255,255,0.02)",
          }}
        >
          {/* Gold foil accent at top */}
          <div
            className="absolute top-0 left-0 right-0 h-8"
            style={{
              background: "linear-gradient(180deg, rgba(212,175,55,0.3) 0%, transparent 100%)",
            }}
          />

          {/* Industry name - vertical */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="flex flex-col items-center gap-1"
              style={{
                writingMode: "vertical-rl",
                textOrientation: "mixed",
                transform: "rotate(180deg)",
              }}
            >
              <span className="font-serif text-lg md:text-xl tracking-wide text-foreground/90">{industry.name}</span>
              <span className="text-[9px] tracking-[0.3em] uppercase text-foreground/40">{industry.subtitle}</span>
            </div>
          </div>

          {/* Gold foil accent at bottom */}
          <div
            className="absolute bottom-0 left-0 right-0 h-6"
            style={{
              background: "linear-gradient(0deg, rgba(212,175,55,0.2) 0%, transparent 100%)",
            }}
          />

          {/* Spine edge detail */}
          <div className="absolute top-6 bottom-6 left-0 w-[1px] bg-gradient-to-b from-transparent via-gold/20 to-transparent" />
        </div>

        {/* Book cover (side) - creates 3D depth */}
        <div
          className="absolute top-0 right-0 w-4 h-full origin-left"
          style={{
            transform: "rotateY(90deg) translateZ(-2px)",
            background: `linear-gradient(90deg, #1a1a1a 0%, #0d0d0d 100%)`,
          }}
        />

        {/* Hover glow */}
        <motion.div
          className="absolute -inset-2 rounded-lg pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at center, ${industry.color}20 0%, transparent 70%)`,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isFocused ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      {/* Focus indicator */}
      <motion.div
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-gold"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: isFocused ? 1 : 0, scale: isFocused ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />
    </motion.button>
  )
}

function OpenBook({
  industry,
  onClose,
}: {
  industry: (typeof industries)[0]
  onClose: () => void
}) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-background/95 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* The open book container */}
      <motion.div
        className="relative w-full max-w-5xl"
        style={{ perspective: "2000px" }}
        initial={{ scale: 0.3, rotateY: -90, opacity: 0 }}
        animate={{ scale: 1, rotateY: 0, opacity: 1 }}
        exit={{ scale: 0.5, rotateY: 90, opacity: 0 }}
        transition={{
          duration: 0.8,
          ease: [0.16, 1, 0.3, 1],
          opacity: { duration: 0.4 },
        }}
      >
        {/* Book shadow */}
        <div
          className="absolute -inset-8 blur-3xl opacity-30 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at center, ${industry.color}40 0%, transparent 70%)` }}
        />

        {/* Book pages container */}
        <div
          className="relative bg-secondary/80 border border-foreground/10 rounded-lg overflow-hidden"
          style={{
            boxShadow: `
              0 25px 50px -12px rgba(0,0,0,0.5),
              0 0 0 1px ${industry.color}20,
              inset 0 1px 0 rgba(255,255,255,0.05)
            `,
          }}
        >
          {/* Industry name overlay - top left */}
          <motion.div
            className="absolute top-4 left-4 md:top-6 md:left-6 z-20"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div
              className="px-3 py-1.5 md:px-4 md:py-2 rounded-sm backdrop-blur-sm"
              style={{ background: `${industry.color}20`, border: `1px solid ${industry.color}40` }}
            >
              <span className="font-serif text-sm md:text-base text-foreground">
                {industry.name} <span className="text-foreground/50">{industry.subtitle}</span>
              </span>
            </div>
          </motion.div>

          {/* Close button */}
          <motion.button
            className="absolute top-4 right-4 md:top-6 md:right-6 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-foreground/10 backdrop-blur-sm border border-foreground/10 hover:bg-foreground/20 transition-colors"
            onClick={onClose}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            aria-label="Close"
          >
            <svg className="w-4 h-4 text-foreground/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>

          {/* Video area - the "pages" of the book */}
          <div className="relative aspect-video">
            {/* Loading state */}
            {!isVideoLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-background/50">
                <motion.div
                  className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                />
              </div>
            )}

            {/* Video/Image content */}
            <motion.img
              src={industry.video}
              alt={`${industry.name} industry showcase`}
              className="w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              onLoad={() => setIsVideoLoaded(true)}
            />

            {/* Page fold effect - left edge */}
            <div
              className="absolute top-0 left-0 bottom-0 w-8 pointer-events-none"
              style={{
                background: "linear-gradient(90deg, rgba(0,0,0,0.3) 0%, transparent 100%)",
              }}
            />

            {/* Page fold effect - right edge */}
            <div
              className="absolute top-0 right-0 bottom-0 w-8 pointer-events-none"
              style={{
                background: "linear-gradient(270deg, rgba(0,0,0,0.3) 0%, transparent 100%)",
              }}
            />
          </div>

          {/* Description caption - below video, outside the "pages" */}
          <motion.div
            className="p-4 md:p-6 border-t border-foreground/5"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <p className="text-foreground/60 text-sm md:text-base leading-relaxed max-w-2xl">{industry.description}</p>

            {/* Action hint */}
            <div className="mt-4 flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-foreground/30">
              <span>Press ESC or click outside to close</span>
            </div>
          </motion.div>
        </div>

        {/* Book spine visible when open */}
        <motion.div
          className="absolute left-0 top-0 bottom-0 w-3 -translate-x-full rounded-l-sm overflow-hidden"
          style={{
            background: `linear-gradient(90deg, ${industry.color}30 0%, ${industry.color}10 100%)`,
            boxShadow: "inset -2px 0 4px rgba(0,0,0,0.3)",
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        />
      </motion.div>
    </motion.div>
  )
}

export function IndustrySection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const shelfRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  const [focusedIndex, setFocusedIndex] = useState(0)
  const [openBook, setOpenBook] = useState<(typeof industries)[0] | null>(null)

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (openBook) {
        if (e.key === "Escape") {
          setOpenBook(null)
        }
        return
      }

      if (e.key === "ArrowRight") {
        setFocusedIndex((prev) => Math.min(prev + 1, industries.length - 1))
      } else if (e.key === "ArrowLeft") {
        setFocusedIndex((prev) => Math.max(prev - 1, 0))
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        setOpenBook(industries[focusedIndex])
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [focusedIndex, openBook])

  // Scroll focused book into view
  useEffect(() => {
    if (shelfRef.current && !openBook) {
      const bookElements = shelfRef.current.children
      const focusedBook = bookElements[focusedIndex] as HTMLElement
      if (focusedBook) {
        focusedBook.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "center",
        })
      }
    }
  }, [focusedIndex, openBook])

  const handleOpenBook = useCallback((industry: (typeof industries)[0]) => {
    setOpenBook(industry)
  }, [])

  const handleCloseBook = useCallback(() => {
    setOpenBook(null)
  }, [])

  return (
    <section id="industry" ref={containerRef} className="relative py-32 md:py-48 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        {/* Warm ambient gradient */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 50% 80%, rgba(212,175,55,0.08) 0%, transparent 60%)",
          }}
        />
        {/* Subtle noise */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            mixBlendMode: "overlay",
          }}
        />
      </div>

      <div className="relative px-6 md:px-12 max-w-[1800px] mx-auto">
        {/* Header */}
        <motion.div
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[11px] tracking-[0.4em] uppercase text-gold mb-6 block">Industries We Serve</span>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground">
              Domain
              <br />
              <span className="text-foreground/40">Expertise</span>
            </h2>

            <p className="text-foreground/50 text-sm md:text-base max-w-md leading-relaxed">
              Deep specialization across sectors where AI creates transformative impact. Select a volume to explore.
            </p>
          </div>
        </motion.div>

        {/* The Bookshelf */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Shelf surface */}
          <div className="relative">
            {/* Books container */}
            <div
              ref={shelfRef}
              className="flex items-end justify-center gap-2 md:gap-3 pb-4 overflow-x-auto scrollbar-hide"
              style={{
                maskImage: "linear-gradient(90deg, transparent, black 5%, black 95%, transparent)",
                WebkitMaskImage: "linear-gradient(90deg, transparent, black 5%, black 95%, transparent)",
              }}
            >
              {industries.map((industry, index) => (
                <BookSpine
                  key={industry.id}
                  industry={industry}
                  index={index}
                  isActive={openBook?.id === industry.id}
                  isFocused={focusedIndex === index && !openBook}
                  onClick={() => handleOpenBook(industry)}
                  onFocus={() => setFocusedIndex(index)}
                />
              ))}
            </div>

            {/* Shelf edge */}
            <div
              className="absolute bottom-0 left-0 right-0 h-3 rounded-sm"
              style={{
                background: "linear-gradient(180deg, #1a1a1a 0%, #0d0d0d 100%)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.03)",
              }}
            />

            {/* Shelf support - left */}
            <div
              className="absolute -bottom-6 left-[10%] w-2 h-6 rounded-b-sm"
              style={{
                background: "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)",
              }}
            />

            {/* Shelf support - right */}
            <div
              className="absolute -bottom-6 right-[10%] w-2 h-6 rounded-b-sm"
              style={{
                background: "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)",
              }}
            />
          </div>

          {/* Navigation hint */}
          <motion.div
            className="mt-12 flex items-center justify-center gap-8 text-[10px] tracking-[0.3em] uppercase text-foreground/30"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <span className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-foreground/5 rounded border border-foreground/10 text-foreground/50">←</kbd>
              <kbd className="px-2 py-1 bg-foreground/5 rounded border border-foreground/10 text-foreground/50">→</kbd>
              <span className="ml-1">Navigate</span>
            </span>
            <span className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-foreground/5 rounded border border-foreground/10 text-foreground/50">
                Enter
              </kbd>
              <span className="ml-1">Open</span>
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Open book overlay */}
      <AnimatePresence>{openBook && <OpenBook industry={openBook} onClose={handleCloseBook} />}</AnimatePresence>
    </section>
  )
}
