"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Industry", href: "#industry" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")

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

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-6"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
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

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            {navItems.map((item, index) => (
              <Link key={item.label} href={item.href} className="relative group py-2" data-magnetic>
                <motion.span
                  className={`text-sm tracking-[0.15em] uppercase transition-colors duration-300 ${
                    activeSection === item.href.slice(1)
                      ? "text-gold"
                      : "text-foreground/60 group-hover:text-foreground"
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                >
                  {item.label}
                </motion.span>
                <motion.span
                  className="absolute bottom-0 left-0 w-full h-px bg-gold origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            ))}
          </div>

          {/* Menu Button */}
          <button
            className="md:hidden relative w-10 h-10 flex items-center justify-center"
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
            className="hidden md:block"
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
            className="fixed inset-0 z-40 bg-background md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col items-center justify-center h-full gap-12">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                >
                  <Link
                    href={item.href}
                    className="font-serif text-4xl text-foreground/80 hover:text-gold transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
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
