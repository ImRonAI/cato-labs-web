"use client"

import type React from "react"
import { useRef, useState, useEffect, useCallback } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"

const products = [
  {
    id: 1,
    title: "LLM Family",
    category: "Foundation Models",
    description:
      "Proprietary suite of fine-tuned large language models optimized for enterprise reasoning and domain expertise",
    icon: "◈",
    accentColor: "#D4AF37",
    capabilities: ["Multi-modal reasoning", "Domain adaptation", "Real-time inference"],
  },
  {
    id: 2,
    title: "Agentic Browser",
    category: "Autonomous Systems",
    description:
      "Intelligent browser agent capable of complex web navigation, research synthesis, and automated task completion",
    icon: "◉",
    accentColor: "#8B5CF6",
    capabilities: ["Autonomous navigation", "Task orchestration", "Data extraction"],
  },
  {
    id: 3,
    title: "Model Context Protocols",
    category: "Infrastructure",
    description:
      "Standardized communication layer enabling seamless interoperability between AI models and external systems",
    icon: "◇",
    accentColor: "#06B6D4",
    capabilities: ["Universal compatibility", "Low latency", "Secure channels"],
  },
  {
    id: 4,
    title: "AI Leisure Consultant",
    category: "Consumer AI",
    description:
      "Personalized lifestyle intelligence system curating bespoke travel, dining, and entertainment experiences",
    icon: "◆",
    accentColor: "#EC4899",
    capabilities: ["Preference learning", "Real-time curation", "Global coverage"],
  },
  {
    id: 5,
    title: "Agent Factory",
    category: "Development Platform",
    description: "No-code orchestration environment for designing, training, and deploying custom AI agent workflows",
    icon: "⬡",
    accentColor: "#10B981",
    capabilities: ["Visual workflow builder", "One-click deploy", "Monitoring suite"],
  },
  {
    id: 6,
    title: "Design Portfolio",
    category: "Creative Suite",
    description: "AI-augmented design system generating cohesive brand identities, interfaces, and visual narratives",
    icon: "◎",
    accentColor: "#F97316",
    capabilities: ["Brand synthesis", "Generative assets", "Style transfer"],
  },
]

// Constellation node positions (normalized 0-1 coordinates)
const nodePositions = [
  { x: 0.15, y: 0.25, z: 0.8 },
  { x: 0.75, y: 0.15, z: 1.0 },
  { x: 0.85, y: 0.55, z: 0.7 },
  { x: 0.25, y: 0.75, z: 0.9 },
  { x: 0.55, y: 0.85, z: 0.6 },
  { x: 0.45, y: 0.45, z: 1.0 },
]

// Connection pairs (indices)
const connections = [
  [0, 5],
  [1, 5],
  [2, 5],
  [3, 5],
  [4, 5],
  [0, 1],
  [1, 2],
  [2, 4],
  [4, 3],
  [3, 0],
]

function ParticleField({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Array<{ x: number; y: number; vx: number; vy: number; size: number; opacity: number }>>(
    [],
  )
  const animationRef = useRef<number>(0)
  const isInitializedRef = useRef(false)
  const mousePosRef = useRef({ x: mouseX, y: mouseY })

  // Update mouse position ref without causing re-renders
  useEffect(() => {
    mousePosRef.current = { x: mouseX, y: mouseY }
  }, [mouseX, mouseY])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { alpha: true })
    if (!ctx) return

    let width = 0
    let height = 0

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio, 2)
      width = canvas.offsetWidth
      height = canvas.offsetHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resizeCanvas()

    // Initialize particles only once
    if (!isInitializedRef.current) {
      const particleCount = 60
      particlesRef.current = Array.from({ length: particleCount }, () => ({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.3 + 0.1,
      }))
      isInitializedRef.current = true
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height)

      const mousePos = mousePosRef.current
      const particles = particlesRef.current

      for (let i = 0; i < particles.length; i++) {
        const particle = particles[i]

        // Mouse repulsion with smoother falloff
        const dx = particle.x - mousePos.x * width
        const dy = particle.y - mousePos.y * height
        const distSq = dx * dx + dy * dy
        const maxDist = 120

        if (distSq < maxDist * maxDist && distSq > 0) {
          const dist = Math.sqrt(distSq)
          const force = Math.pow((maxDist - dist) / maxDist, 2) * 0.015
          particle.vx += (dx / dist) * force
          particle.vy += (dy / dist) * force
        }

        // Apply velocity with stronger damping for stability
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vx *= 0.97
        particle.vy *= 0.97

        // Wrap around edges
        if (particle.x < 0) particle.x = width
        else if (particle.x > width) particle.x = 0
        if (particle.y < 0) particle.y = height
        else if (particle.y > height) particle.y = 0

        // Draw particle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(212, 175, 55, ${particle.opacity})`
        ctx.fill()
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      resizeCanvas()
    }

    window.addEventListener("resize", handleResize, { passive: true })

    return () => {
      window.removeEventListener("resize", handleResize)
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-50" />
}

function ConnectionLine({
  start,
  end,
  isActive,
  isReady,
}: {
  start: { x: number; y: number }
  end: { x: number; y: number }
  isActive: boolean
  isReady: boolean
}) {
  const midX = (start.x + end.x) / 2
  const midY = (start.y + end.y) / 2
  const curvature = 0.15
  const dx = end.x - start.x
  const dy = end.y - start.y
  const controlX = midX - dy * curvature
  const controlY = midY + dx * curvature

  const d = `M ${start.x} ${start.y} Q ${controlX} ${controlY} ${end.x} ${end.y}`

  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={isActive ? "rgba(212, 175, 55, 0.4)" : "rgba(212, 175, 55, 0.08)"}
        strokeWidth={isActive ? 1.5 : 1}
        style={{
          opacity: isReady ? 1 : 0,
          transition: "stroke 0.5s ease, stroke-width 0.5s ease, opacity 1s ease",
        }}
      />
      {/* Animated dash overlay */}
      <path
        d={d}
        fill="none"
        stroke={isActive ? "rgba(212, 175, 55, 0.6)" : "rgba(212, 175, 55, 0.12)"}
        strokeWidth={isActive ? 1.5 : 1}
        strokeDasharray="6 12"
        className="animate-dash"
        style={{
          opacity: isReady ? 1 : 0,
          transition: "stroke 0.5s ease, stroke-width 0.5s ease, opacity 1s ease",
        }}
      />
    </g>
  )
}

function ProductNode({
  product,
  position,
  index,
  isSelected,
  isHovered,
  onSelect,
  onHover,
  mouseX,
  mouseY,
  containerWidth,
  containerHeight,
}: {
  product: (typeof products)[0]
  position: { x: number; y: number; z: number }
  index: number
  isSelected: boolean
  isHovered: boolean
  onSelect: (id: number | null) => void
  onHover: (id: number | null) => void
  mouseX: number
  mouseY: number
  containerWidth: number
  containerHeight: number
}) {
  const nodeRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [tiltX, setTiltX] = useState(0)
  const [tiltY, setTiltY] = useState(0)

  // Stagger visibility for entrance animation
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 150 + index * 100)
    return () => clearTimeout(timer)
  }, [index])

  // Calculate position with parallax
  const parallaxStrength = 25 * position.z
  const baseX = position.x * containerWidth
  const baseY = position.y * containerHeight
  const offsetX = (mouseX - 0.5) * parallaxStrength
  const offsetY = (mouseY - 0.5) * parallaxStrength

  // Smooth tilt on hover
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!nodeRef.current) return
    const rect = nodeRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    setTiltY(((e.clientX - centerX) / rect.width) * 12)
    setTiltX(-((e.clientY - centerY) / rect.height) * 12)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setTiltX(0)
    setTiltY(0)
    onHover(null)
  }, [onHover])

  const isExpanded = isHovered || isSelected
  const scale = isSelected ? 1.1 : isHovered ? 1.05 : 1

  return (
    <div
      ref={nodeRef}
      className="absolute cursor-pointer"
      style={{
        left: baseX + offsetX,
        top: baseY + offsetY,
        transform: `translate(-50%, -50%) scale(${scale})`,
        zIndex: isSelected ? 50 : isHovered ? 40 : 10 + index,
        opacity: isVisible ? 1 : 0,
        transition:
          "left 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), top 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease",
        perspective: "1000px",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => onHover(product.id)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(isSelected ? null : product.id)}
    >
      <div
        style={{
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.2s ease-out",
        }}
      >
        {/* Outer glow */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${product.accentColor}25 0%, transparent 70%)`,
            filter: "blur(25px)",
            transform: `scale(${isExpanded ? 2.8 : 2.2})`,
            opacity: isExpanded ? 0.9 : 0.4,
            transition: "transform 0.5s ease, opacity 0.5s ease",
          }}
        />

        {/* Main card */}
        <div
          className="relative overflow-hidden rounded-2xl"
          style={{
            width: isSelected ? 320 : isHovered ? 280 : 160,
            height: isSelected ? 300 : isHovered ? 220 : 160,
            background: "rgba(8, 8, 12, 0.95)",
            backdropFilter: "blur(20px)",
            border: `1px solid ${isExpanded ? product.accentColor + "50" : "rgba(255,255,255,0.06)"}`,
            boxShadow: isExpanded
              ? `0 25px 80px -20px ${product.accentColor}30, 0 0 40px ${product.accentColor}15, inset 0 1px 0 rgba(255,255,255,0.05)`
              : "0 20px 60px -20px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.03)",
            transition:
              "width 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), height 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.4s ease, box-shadow 0.4s ease",
          }}
        >
          {/* Rotating border gradient */}
          <div
            className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden"
            style={{
              opacity: isExpanded ? 0.6 : 0,
              transition: "opacity 0.4s ease",
            }}
          >
            <div
              className="absolute inset-[-100%] animate-spin-slow"
              style={{
                background: `conic-gradient(from 0deg, transparent 0%, ${product.accentColor}40 25%, transparent 50%, ${product.accentColor}40 75%, transparent 100%)`,
              }}
            />
          </div>

          {/* Card inner mask */}
          <div className="absolute inset-[1px] rounded-2xl bg-[rgba(8,8,12,0.98)]" />

          {/* Content */}
          <div className="relative h-full p-5 flex flex-col">
            {/* Header */}
            <div className="flex items-start justify-between">
              {/* Icon */}
              <div className="relative">
                <div
                  className="absolute inset-0 blur-lg"
                  style={{
                    backgroundColor: product.accentColor,
                    opacity: 0.5,
                    transition: "opacity 0.3s ease",
                  }}
                />
                <span className="relative text-2xl block animate-pulse-subtle" style={{ color: product.accentColor }}>
                  {product.icon}
                </span>
              </div>

              {/* Category badge */}
              <div
                className="overflow-hidden"
                style={{
                  maxWidth: isExpanded ? 150 : 0,
                  opacity: isExpanded ? 1 : 0,
                  transition: "max-width 0.4s ease 0.1s, opacity 0.3s ease 0.15s",
                }}
              >
                <span
                  className="text-[9px] tracking-[0.25em] uppercase px-2.5 py-1 whitespace-nowrap block"
                  style={{
                    color: product.accentColor,
                    border: `1px solid ${product.accentColor}30`,
                    backgroundColor: `${product.accentColor}08`,
                  }}
                >
                  {product.category}
                </span>
              </div>
            </div>

            {/* Title */}
            <div className="mt-auto">
              <h3
                className="font-serif text-foreground leading-tight"
                style={{
                  fontSize: isSelected ? "1.4rem" : isHovered ? "1.2rem" : "0.95rem",
                  transition: "font-size 0.4s ease",
                }}
              >
                {product.title}
              </h3>

              {/* Expandable content */}
              <div
                className="overflow-hidden"
                style={{
                  maxHeight: isExpanded ? 200 : 0,
                  opacity: isExpanded ? 1 : 0,
                  transition: "max-height 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.4s ease 0.1s",
                }}
              >
                <p className="text-foreground/50 text-xs leading-relaxed mt-3">{product.description}</p>

                {/* Capabilities */}
                <div
                  className="mt-4 space-y-1.5"
                  style={{
                    opacity: isSelected ? 1 : 0,
                    transform: isSelected ? "translateY(0)" : "translateY(10px)",
                    transition: "opacity 0.3s ease 0.2s, transform 0.3s ease 0.2s",
                  }}
                >
                  {product.capabilities.map((cap, i) => (
                    <div
                      key={cap}
                      className="flex items-center gap-2"
                      style={{
                        opacity: isSelected ? 1 : 0,
                        transform: isSelected ? "translateX(0)" : "translateX(-10px)",
                        transition: `opacity 0.3s ease ${0.25 + i * 0.05}s, transform 0.3s ease ${0.25 + i * 0.05}s`,
                      }}
                    >
                      <div className="w-1 h-1 rounded-full" style={{ backgroundColor: product.accentColor }} />
                      <span className="text-[10px] tracking-wider uppercase text-foreground/50">{cap}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button
                  className="mt-4 flex items-center gap-2 text-[10px] tracking-[0.15em] uppercase group/btn"
                  style={{
                    color: product.accentColor,
                    opacity: isExpanded ? 1 : 0,
                    transition: "opacity 0.3s ease 0.15s",
                  }}
                >
                  <span className="group-hover/btn:tracking-[0.2em] transition-all duration-300">Explore</span>
                  <svg
                    className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Shimmer effect */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(105deg, transparent 40%, ${product.accentColor}08 50%, transparent 60%)`,
              transform: isExpanded ? "translateX(200%)" : "translateX(-200%)",
              transition: "transform 1.2s ease",
            }}
          />
        </div>

        {/* Connection node indicator */}
        <div
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full animate-pulse-glow"
          style={{
            backgroundColor: product.accentColor,
            boxShadow: `0 0 10px ${product.accentColor}80`,
          }}
        />
      </div>
    </div>
  )
}

function MobileProductCard({
  product,
  index,
  isExpanded,
  onToggle,
}: {
  product: (typeof products)[0]
  index: number
  isExpanded: boolean
  onToggle: (id: number | null) => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative"
    >
      <div
        onClick={() => onToggle(isExpanded ? null : product.id)}
        className="relative overflow-hidden rounded-2xl cursor-pointer active:scale-[0.98] transition-transform duration-200"
        style={{
          background: "rgba(8, 8, 12, 0.95)",
          backdropFilter: "blur(20px)",
          border: `1px solid ${isExpanded ? product.accentColor + "50" : "rgba(255,255,255,0.06)"}`,
          boxShadow: isExpanded
            ? `0 20px 60px -15px ${product.accentColor}25, 0 0 30px ${product.accentColor}10`
            : "0 10px 40px -15px rgba(0,0,0,0.5)",
        }}
      >
        {/* Accent glow */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${product.accentColor}60, transparent)`,
            opacity: isExpanded ? 1 : 0.3,
            transition: "opacity 0.3s ease",
          }}
        />

        {/* Card content */}
        <div className="p-5">
          {/* Header row */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Icon */}
              <div className="relative">
                <div
                  className="absolute inset-0 blur-md"
                  style={{ backgroundColor: product.accentColor, opacity: 0.4 }}
                />
                <span className="relative text-2xl block" style={{ color: product.accentColor }}>
                  {product.icon}
                </span>
              </div>

              {/* Title & Category */}
              <div>
                <h3 className="font-serif text-lg text-foreground leading-tight">{product.title}</h3>
                <span className="text-[10px] tracking-[0.2em] uppercase" style={{ color: product.accentColor + "99" }}>
                  {product.category}
                </span>
              </div>
            </div>

            {/* Expand indicator */}
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                backgroundColor: isExpanded ? product.accentColor + "15" : "rgba(255,255,255,0.03)",
                transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke={isExpanded ? product.accentColor : "rgba(255,255,255,0.4)"}
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Expandable content */}
          <div
            className="overflow-hidden transition-all duration-500 ease-out"
            style={{
              maxHeight: isExpanded ? 300 : 0,
              opacity: isExpanded ? 1 : 0,
            }}
          >
            <div className="pt-4 mt-4 border-t border-foreground/5">
              <p className="text-foreground/50 text-sm leading-relaxed">{product.description}</p>

              {/* Capabilities */}
              <div className="mt-4 flex flex-wrap gap-2">
                {product.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full"
                    style={{
                      color: product.accentColor,
                      backgroundColor: product.accentColor + "10",
                      border: `1px solid ${product.accentColor}20`,
                    }}
                  >
                    {cap}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <button
                className="mt-5 flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase"
                style={{ color: product.accentColor }}
              >
                <span>Explore Product</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Connection line decoration */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-8 -mb-8"
          style={{
            background: `linear-gradient(to bottom, ${product.accentColor}40, transparent)`,
            opacity: index < products.length - 1 ? 1 : 0,
          }}
        />
      </div>
    </motion.div>
  )
}

export function WorkSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const constellationRef = useRef<HTMLDivElement>(null)
  const [containerSize, setContainerSize] = useState({ width: 1200, height: 800 })
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null)
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)
  const [isReady, setIsReady] = useState(false)
  const [isMobile, setIsMobile] = useState<boolean | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const titleYRaw = useTransform(scrollYProgress, [0, 0.3], [80, 0])
  const titleOpacityRaw = useTransform(scrollYProgress, [0, 0.2], [0, 1])
  const constellationScaleRaw = useTransform(scrollYProgress, [0.1, 0.35], [0.9, 1])
  const constellationOpacityRaw = useTransform(scrollYProgress, [0.1, 0.25], [0, 1])

  const springConfig = { stiffness: 100, damping: 30, mass: 1 }
  const titleY = useSpring(titleYRaw, springConfig)
  const titleOpacity = useSpring(titleOpacityRaw, springConfig)
  const constellationScale = useSpring(constellationScaleRaw, springConfig)
  const constellationOpacity = useSpring(constellationOpacityRaw, springConfig)

  useEffect(() => {
    const updateSize = () => {
      // Check for mobile viewport
      setIsMobile(window.innerWidth < 768)

      if (constellationRef.current) {
        setContainerSize({
          width: constellationRef.current.offsetWidth,
          height: constellationRef.current.offsetHeight,
        })
      }
    }

    updateSize()
    // Delay ready state for smooth entrance
    const timer = setTimeout(() => setIsReady(true), 300)

    window.addEventListener("resize", updateSize, { passive: true })
    return () => {
      window.removeEventListener("resize", updateSize)
      clearTimeout(timer)
    }
  }, [])

  const mouseMoveRAF = useRef<number>(0)
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (mouseMoveRAF.current) return

    mouseMoveRAF.current = requestAnimationFrame(() => {
      if (!constellationRef.current) {
        mouseMoveRAF.current = 0
        return
      }
      const rect = constellationRef.current.getBoundingClientRect()
      setMousePos({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      })
      mouseMoveRAF.current = 0
    })
  }, [])

  // Get node positions for connections
  const getNodeScreenPosition = useCallback(
    (index: number) => {
      const pos = nodePositions[index]
      return {
        x: pos.x * containerSize.width,
        y: pos.y * containerSize.height,
      }
    },
    [containerSize],
  )

  return (
    <section id="work" ref={containerRef} className="relative pt-24 md:pt-48 pb-16 md:pb-24 overflow-hidden">
      {/* CSS for animations */}
      <style jsx>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -18;
          }
        }
        .animate-dash {
          animation: dash 1.5s linear infinite;
        }
        @keyframes spin-slow {
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
        @keyframes pulse-subtle {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.85;
            transform: scale(1.05);
          }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 3s ease-in-out infinite;
        }
        @keyframes pulse-glow {
          0%, 100% {
            opacity: 0.6;
            transform: translate(-50%, 0) scale(1);
          }
          50% {
            opacity: 1;
            transform: translate(-50%, 0) scale(1.3);
          }
        }
        .animate-pulse-glow {
          animation: pulse-glow 2.5s ease-in-out infinite;
        }
      `}</style>

      {/* Section header */}
      <div className="px-5 md:px-12 max-w-[1800px] mx-auto mb-10 md:mb-16">
        <motion.div
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-8"
          style={{ y: titleY, opacity: titleOpacity }}
        >
          <div>
            <span className="text-[10px] md:text-[11px] tracking-[0.3em] md:tracking-[0.4em] uppercase text-gold mb-3 md:mb-4 block">
              Product Suite
            </span>
            <h2 className="font-serif text-4xl md:text-7xl lg:text-8xl text-foreground">
              Our
              <br />
              Products
            </h2>
          </div>
          <p className="max-w-md text-foreground/50 text-xs md:text-sm leading-relaxed md:text-right">
            <span className="hidden md:inline">
              Explore our constellation of AI systems. Each node represents years of research distilled into elegant, powerful solutions. Hover to discover, click to focus.
            </span>
            <span className="md:hidden">
              Tap to explore our AI systems. Each represents years of research distilled into elegant, powerful solutions.
            </span>
          </p>
        </motion.div>
      </div>

      {/* Mobile: Vertical scrollable cards */}
      <div className={isMobile === null ? "md:hidden" : isMobile ? "" : "hidden"}>
        <div className="px-5 space-y-4">
          {products.map((product, index) => (
            <MobileProductCard
              key={product.id}
              product={product}
              index={index}
              isExpanded={selectedProduct === product.id}
              onToggle={setSelectedProduct}
            />
          ))}
        </div>
      </div>

      {/* Desktop: Constellation view */}
      <div className={isMobile === null ? "hidden md:block" : isMobile ? "hidden" : ""}>
          <motion.div
            ref={constellationRef}
            className="relative mx-auto max-w-[1600px] h-[700px] md:h-[800px]"
            style={{
              scale: constellationScale,
              opacity: constellationOpacity,
            }}
            onMouseMove={handleMouseMove}
          >
            {/* Particle field */}
            <ParticleField mouseX={mousePos.x} mouseY={mousePos.y} />

            {/* Connection lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <g filter="url(#glow)">
                {connections.map(([startIdx, endIdx]) => (
                  <ConnectionLine
                    key={`${startIdx}-${endIdx}`}
                    start={getNodeScreenPosition(startIdx)}
                    end={getNodeScreenPosition(endIdx)}
                    isActive={
                      hoveredProduct === products[startIdx]?.id ||
                      hoveredProduct === products[endIdx]?.id ||
                      selectedProduct === products[startIdx]?.id ||
                      selectedProduct === products[endIdx]?.id
                    }
                    isReady={isReady}
                  />
                ))}
              </g>
            </svg>

            {/* Product nodes */}
            {products.map((product, index) => (
              <ProductNode
                key={product.id}
                product={product}
                position={nodePositions[index]}
                index={index}
                isSelected={selectedProduct === product.id}
                isHovered={hoveredProduct === product.id}
                onSelect={setSelectedProduct}
                onHover={setHoveredProduct}
                mouseX={mousePos.x}
                mouseY={mousePos.y}
                containerWidth={containerSize.width}
                containerHeight={containerSize.height}
              />
            ))}

            {/* Central gravitational indicator */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{
                opacity: isReady ? 0.25 : 0,
                transition: "opacity 1s ease 0.5s",
              }}
            >
              <div
                className="w-64 h-64 rounded-full border border-gold/10"
                style={{
                  animation: "pulse 4s ease-in-out infinite",
                }}
              />
              <div
                className="absolute inset-8 rounded-full border border-gold/10"
                style={{
                  animation: "pulse 4s ease-in-out infinite 0.5s",
                }}
              />
            </div>
          </motion.div>

          {/* Bottom hint - desktop only */}
          <div
            className="text-center mt-12"
            style={{
              opacity: isReady ? 1 : 0,
              transition: "opacity 0.6s ease 1s",
            }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/30">
              Move cursor to navigate the constellation
            </span>
          </div>
        </>
      </div>

      {/* View all link */}
      <div
        className="px-5 md:px-12 max-w-[1800px] mx-auto mt-10 md:mt-16 flex justify-center"
        style={{
          opacity: isReady ? 1 : 0,
          transition: "opacity 0.6s ease 1.2s",
        }}
      >
        <a
          href="#"
          className="group flex items-center gap-4 md:gap-6 px-8 md:px-12 py-4 md:py-6 border border-foreground/10 hover:border-gold/50 active:scale-[0.98] transition-all duration-500"
          data-magnetic
        >
          <span className="text-xs md:text-sm tracking-[0.15em] md:tracking-[0.2em] uppercase text-foreground/60 group-hover:text-foreground transition-colors">
            Explore All Products
          </span>
          <span className="w-8 md:w-12 h-px bg-foreground/20 group-hover:bg-gold group-hover:w-16 md:group-hover:w-20 transition-all duration-500" />
        </a>
      </div>
    </section>
  )
}
