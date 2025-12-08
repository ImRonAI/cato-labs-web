"use client"

import type React from "react"

import { useState, useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

// Products data (matches work-section)
const products = [
  {
    title: "LLM Family",
    category: "Foundation Models",
    description: "Proprietary suite of fine-tuned large language models",
    icon: "◈",
    href: "#work",
    color: "#D4AF37",
  },
  {
    title: "Agentic Browser",
    category: "Autonomous Systems",
    description: "Intelligent browser agent for complex web navigation",
    icon: "◉",
    href: "#work",
    color: "#8B5CF6",
  },
  {
    title: "Model Context Protocols",
    category: "Infrastructure",
    description: "Standardized communication layer for AI interoperability",
    icon: "◇",
    href: "#work",
    color: "#06B6D4",
  },
  {
    title: "AI Leisure Consultant",
    category: "Consumer AI",
    description: "Personalized lifestyle intelligence system",
    icon: "◆",
    href: "#work",
    color: "#EC4899",
  },
  {
    title: "Agent Factory",
    category: "Development Platform",
    description: "No-code orchestration for custom AI workflows",
    icon: "⬡",
    href: "#work",
    color: "#10B981",
  },
  {
    title: "Design Portfolio",
    category: "Creative Suite",
    description: "AI-augmented design system for brand identities",
    icon: "◎",
    href: "#work",
    color: "#F97316",
  },
]

// Services data (matches services-section)
const services = [
  { title: "AI Strategy", subtitle: "Consulting", href: "#services" },
  { title: "Custom Models", subtitle: "Development", href: "#services" },
  { title: "Integrations", subtitle: "Engineering", href: "#services" },
  { title: "Research", subtitle: "Innovation", href: "#services" },
  { title: "MCP & A2A", subtitle: "Protocols", href: "#services" },
  { title: "AI Agents", subtitle: "Autonomous Systems", href: "#services" },
  { title: "Web & App", subtitle: "Development", href: "#services" },
]

// Industries data (matches industry-section)
const industries = [
  { name: "Healthcare", subtitle: "& Life Sciences", href: "#industry", color: "#4ECDC4" },
  { name: "Financial", subtitle: "Services", href: "#industry", color: "#FFD93D" },
  { name: "Enterprise", subtitle: "& SaaS", href: "#industry", color: "#6C5CE7" },
  { name: "Retail", subtitle: "& E-commerce", href: "#industry", color: "#FF6B6B" },
  { name: "Manufacturing", subtitle: "& Logistics", href: "#industry", color: "#A8E6CF" },
  { name: "Media", subtitle: "& Entertainment", href: "#industry", color: "#DDA0DD" },
]

// About submenu
const aboutItems = [
  { title: "The Team", description: "Meet the minds behind Cato Labs", href: "#about" },
  { title: "Who We Are", description: "Our story, mission, and values", href: "#about" },
  { title: "Why Cato?", description: "What sets us apart in the AI landscape", href: "#about" },
]

// Contact submenu
const contactItems = [
  { title: "Contact Us", description: "Get in touch with our team", icon: "✉", href: "#contact" },
  { title: "Call You", description: "Schedule a callback at your convenience", icon: "✆", href: "#contact" },
  { title: "Inquiries", description: "Partnership and business opportunities", icon: "◈", href: "#contact" },
]

type DropdownType = "products" | "services" | "industries" | "about" | "contact" | null

// Dropdown container with premium styling
function DropdownContainer({
  children,
  isOpen,
  width = "auto",
}: {
  children: React.ReactNode
  isOpen: boolean
  width?: string
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute top-full left-1/2 pt-4"
          style={{ width, transform: "translateX(-50%)" }}
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.96 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Premium container */}
          <div
            className="relative rounded-lg overflow-hidden"
            style={{
              background: "linear-gradient(180deg, rgba(18,18,18,0.98) 0%, rgba(12,12,12,0.98) 100%)",
              boxShadow: `
                0 25px 50px -12px rgba(0,0,0,0.6),
                0 0 0 1px rgba(212,175,55,0.1),
                inset 0 1px 0 rgba(255,255,255,0.03)
              `,
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Gold accent line at top */}
            <div
              className="absolute top-0 left-0 right-0 h-[1px]"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.5) 50%, transparent 100%)",
              }}
            />

            {/* Noise texture overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              }}
            />

            {/* Content */}
            <div className="relative">{children}</div>
          </div>

          {/* Pointer triangle */}
          <div
            className="absolute top-[10px] left-1/2 -translate-x-1/2 w-3 h-3 rotate-45"
            style={{
              background: "rgba(18,18,18,0.98)",
              boxShadow: "-1px -1px 0 rgba(212,175,55,0.1)",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Products Mega Menu
function ProductsDropdown({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <DropdownContainer isOpen={isOpen} width="680px">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-5 pb-4 border-b border-foreground/5">
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold">Our Products</span>
          <Link
            href="#work"
            onClick={onClose}
            className="text-[10px] tracking-[0.2em] uppercase text-foreground/40 hover:text-gold transition-colors flex items-center gap-1"
          >
            View All
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 gap-3">
          {products.map((product, i) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <Link
                href={product.href}
                onClick={onClose}
                className="group flex items-start gap-3 p-3 rounded-md hover:bg-foreground/[0.03] transition-all duration-300"
              >
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${product.color}15 0%, transparent 100%)`,
                    border: `1px solid ${product.color}30`,
                  }}
                >
                  <span style={{ color: product.color }} className="text-lg">
                    {product.icon}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm text-foreground group-hover:text-gold transition-colors">
                      {product.title}
                    </span>
                  </div>
                  <span className="text-[10px] tracking-[0.15em] uppercase text-foreground/30">{product.category}</span>
                  <p className="text-xs text-foreground/40 mt-1 line-clamp-1">{product.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </DropdownContainer>
  )
}

// Services Dropdown
function ServicesDropdown({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <DropdownContainer isOpen={isOpen} width="420px">
      <div className="p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-foreground/5">
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold">Services</span>
          <Link
            href="#services"
            onClick={onClose}
            className="text-[10px] tracking-[0.2em] uppercase text-foreground/40 hover:text-gold transition-colors flex items-center gap-1"
          >
            Explore
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Services list */}
        <div className="space-y-1">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04, duration: 0.3 }}
            >
              <Link
                href={service.href}
                onClick={onClose}
                className="group flex items-center justify-between p-2.5 rounded-md hover:bg-foreground/[0.03] transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  {/* Number */}
                  <span className="text-[10px] text-foreground/20 font-mono w-5">0{i + 1}</span>

                  {/* Title */}
                  <span className="text-sm text-foreground/70 group-hover:text-gold transition-colors">
                    {service.title}
                  </span>
                </div>

                {/* Subtitle */}
                <span className="text-[10px] tracking-[0.15em] uppercase text-foreground/30">{service.subtitle}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </DropdownContainer>
  )
}

// Industries Dropdown
function IndustriesDropdown({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <DropdownContainer isOpen={isOpen} width="500px">
      <div className="p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-foreground/5">
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold">Domain Expertise</span>
          <Link
            href="#industry"
            onClick={onClose}
            className="text-[10px] tracking-[0.2em] uppercase text-foreground/40 hover:text-gold transition-colors flex items-center gap-1"
          >
            View Library
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Industries grid */}
        <div className="grid grid-cols-2 gap-2">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <Link
                href={industry.href}
                onClick={onClose}
                className="group relative flex items-center gap-3 p-3 rounded-md overflow-hidden transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${industry.color}08 0%, transparent 100%)`,
                }}
              >
                {/* Hover background */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${industry.color}15 0%, transparent 100%)`,
                  }}
                />

                {/* Color indicator */}
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0 transition-transform duration-300 group-hover:scale-150"
                  style={{ background: industry.color }}
                />

                {/* Content */}
                <div className="relative">
                  <span className="text-sm text-foreground/70 group-hover:text-foreground transition-colors block">
                    {industry.name}
                  </span>
                  <span className="text-[10px] text-foreground/30">{industry.subtitle}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </DropdownContainer>
  )
}

// About Dropdown
function AboutDropdown({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <DropdownContainer isOpen={isOpen} width="320px">
      <div className="p-5">
        {/* Header */}
        <div className="mb-4 pb-3 border-b border-foreground/5">
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold">About Us</span>
        </div>

        {/* Items */}
        <div className="space-y-1">
          {aboutItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <Link
                href={item.href}
                onClick={onClose}
                className="group block p-3 rounded-md hover:bg-foreground/[0.03] transition-all duration-300"
              >
                <span className="text-sm text-foreground/70 group-hover:text-gold transition-colors block mb-1">
                  {item.title}
                </span>
                <span className="text-xs text-foreground/30">{item.description}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </DropdownContainer>
  )
}

// Contact Dropdown
function ContactDropdown({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <DropdownContainer isOpen={isOpen} width="300px">
      <div className="p-5">
        {/* Header */}
        <div className="mb-4 pb-3 border-b border-foreground/5">
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold">Get In Touch</span>
        </div>

        {/* Items */}
        <div className="space-y-1">
          {contactItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <Link
                href={item.href}
                onClick={onClose}
                className="group flex items-start gap-3 p-3 rounded-md hover:bg-foreground/[0.03] transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-8 h-8 rounded bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                  <span className="text-gold text-sm">{item.icon}</span>
                </div>

                {/* Content */}
                <div>
                  <span className="text-sm text-foreground/70 group-hover:text-gold transition-colors block mb-0.5">
                    {item.title}
                  </span>
                  <span className="text-xs text-foreground/30">{item.description}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </DropdownContainer>
  )
}

// Nav Item with dropdown
function NavItemWithDropdown({
  label,
  dropdownType,
  activeDropdown,
  onHover,
  onLeave,
  children,
}: {
  label: string
  dropdownType: DropdownType
  activeDropdown: DropdownType
  onHover: (type: DropdownType) => void
  onLeave: () => void
  children: React.ReactNode
}) {
  const isActive = activeDropdown === dropdownType

  return (
    <div className="relative" onMouseEnter={() => onHover(dropdownType)} onMouseLeave={onLeave}>
      <button className="relative group py-2 flex items-center gap-1" aria-expanded={isActive} aria-haspopup="true">
        <span
          className={`text-sm tracking-[0.15em] uppercase transition-colors duration-300 ${
            isActive ? "text-gold" : "text-foreground/60 group-hover:text-foreground"
          }`}
        >
          {label}
        </span>

        {/* Dropdown arrow */}
        <motion.svg
          className={`w-3 h-3 transition-colors duration-300 ${isActive ? "text-gold" : "text-foreground/40"}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          animate={{ rotate: isActive ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>

        {/* Underline */}
        <motion.span
          className="absolute bottom-0 left-0 right-0 h-px bg-gold origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isActive ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </button>

      {children}
    </div>
  )
}

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<DropdownType>(null)
  const [activeSection, setActiveSection] = useState("")
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      const sections = ["work", "services", "industry", "about", "contact"]
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleDropdownHover = useCallback((type: DropdownType) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setActiveDropdown(type)
  }, [])

  const handleDropdownLeave = useCallback(() => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null)
    }, 150)
  }, [])

  const closeDropdown = useCallback(() => {
    setActiveDropdown(null)
  }, [])

  // Mobile menu items for dropdowns
  const mobileMenuItems = [
    { label: "Our Products", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Domain Expertise", href: "#industry" },
    { label: "About Us", href: "#about" },
    { label: "Contact Us", href: "#contact" },
  ]

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Background blur when scrolled */}
        <motion.div
          className="absolute inset-0 -z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isScrolled ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{
            background: "linear-gradient(180deg, rgba(9,9,9,0.9) 0%, rgba(9,9,9,0.7) 100%)",
            backdropFilter: "blur(12px)",
          }}
        />

        <nav className="flex items-center justify-between max-w-[1800px] mx-auto">
          {/* Logo */}
          <Link href="/" className="relative group" data-magnetic>
            <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.02 }} transition={{ duration: 0.3 }}>
              <div className="w-10 h-10 border border-gold/50 flex items-center justify-center relative overflow-hidden">
                <span className="font-serif text-xl text-gold">C</span>
                <motion.div
                  className="absolute inset-0 bg-gold/10"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="hidden sm:block">
                <span className="text-sm tracking-[0.3em] text-foreground/80 uppercase">Cato Labs</span>
              </div>
            </motion.div>
          </Link>

          {/* Desktop Navigation with Dropdowns */}
          <div className="hidden lg:flex items-center gap-10">
            {/* Our Products */}
            <NavItemWithDropdown
              label="Our Products"
              dropdownType="products"
              activeDropdown={activeDropdown}
              onHover={handleDropdownHover}
              onLeave={handleDropdownLeave}
            >
              <ProductsDropdown isOpen={activeDropdown === "products"} onClose={closeDropdown} />
            </NavItemWithDropdown>

            {/* Services */}
            <NavItemWithDropdown
              label="Services"
              dropdownType="services"
              activeDropdown={activeDropdown}
              onHover={handleDropdownHover}
              onLeave={handleDropdownLeave}
            >
              <ServicesDropdown isOpen={activeDropdown === "services"} onClose={closeDropdown} />
            </NavItemWithDropdown>

            {/* Domain Expertise */}
            <NavItemWithDropdown
              label="Domain Expertise"
              dropdownType="industries"
              activeDropdown={activeDropdown}
              onHover={handleDropdownHover}
              onLeave={handleDropdownLeave}
            >
              <IndustriesDropdown isOpen={activeDropdown === "industries"} onClose={closeDropdown} />
            </NavItemWithDropdown>

            {/* About Us */}
            <NavItemWithDropdown
              label="About Us"
              dropdownType="about"
              activeDropdown={activeDropdown}
              onHover={handleDropdownHover}
              onLeave={handleDropdownLeave}
            >
              <AboutDropdown isOpen={activeDropdown === "about"} onClose={closeDropdown} />
            </NavItemWithDropdown>

            {/* Contact Us */}
            <NavItemWithDropdown
              label="Contact Us"
              dropdownType="contact"
              activeDropdown={activeDropdown}
              onHover={handleDropdownHover}
              onLeave={handleDropdownLeave}
            >
              <ContactDropdown isOpen={activeDropdown === "contact"} onClose={closeDropdown} />
            </NavItemWithDropdown>
          </div>

          {/* Menu Button (Mobile/Tablet) */}
          <button
            className="lg:hidden relative w-10 h-10 flex items-center justify-center"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-magnetic
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            <div className="flex flex-col gap-1.5">
              <motion.span
                className="w-6 h-px bg-foreground block"
                animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 3 : 0 }}
              />
              <motion.span
                className="w-6 h-px bg-foreground block"
                animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -3 : 0 }}
              />
            </div>
          </button>

          {/* CTA Button */}
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Link
              href="#contact"
              className="btn-premium relative px-8 py-3 border border-gold/30 text-sm tracking-[0.2em] uppercase text-foreground/80 hover:text-gold hover:border-gold transition-all duration-500"
              data-magnetic
            >
              Inquire
            </Link>
          </motion.div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-background lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Background texture */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              }}
            />

            <div className="flex flex-col items-center justify-center h-full gap-8 relative">
              {mobileMenuItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                >
                  <Link
                    href={item.href}
                    className="font-serif text-3xl md:text-4xl text-foreground/80 hover:text-gold transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile CTA */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="mt-8"
              >
                <Link
                  href="#contact"
                  className="px-10 py-4 border border-gold/50 text-sm tracking-[0.3em] uppercase text-gold hover:bg-gold/10 transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Inquire Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress */}
      <motion.div
        className="fixed bottom-8 right-8 z-50 hidden md:flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: isScrolled ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="w-px h-20 bg-foreground/10 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full bg-gold"
            style={{
              height: "100%",
              scaleY: isScrolled ? 1 : 0,
              transformOrigin: "top",
            }}
          />
        </div>
        <span
          className="text-[10px] tracking-[0.3em] text-foreground/40 uppercase rotate-180"
          style={{ writingMode: "vertical-rl" }}
        >
          Scroll
        </span>
      </motion.div>
    </>
  )
}
