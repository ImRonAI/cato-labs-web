"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-24 border-t border-foreground/10">
      <div className="px-6 md:px-12 max-w-[1800px] mx-auto">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
          {/* Logo & tagline */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-block mb-6" data-magnetic>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border border-gold/50 flex items-center justify-center">
                  <span className="font-serif text-xl text-gold">C</span>
                </div>
                <span className="text-sm tracking-[0.3em] text-foreground/80 uppercase">Cato Labs</span>
              </div>
            </Link>
            <p className="text-foreground/40 text-sm leading-relaxed max-w-xs">
              A boutique AI research laboratory and consultancy. We architect intelligent systems that redefine what's
              possible.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/30 block mb-6">Navigate</span>
            <ul className="space-y-3">
              {["Work", "Services", "About", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="text-sm text-foreground/60 hover:text-foreground transition-colors"
                    data-magnetic
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/30 block mb-6">Services</span>
            <ul className="space-y-3">
              {["AI Strategy", "Custom Models", "Integration", "Research"].map((item) => (
                <li key={item}>
                  <span className="text-sm text-foreground/60">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/30 block mb-6">Contact</span>
            <div className="space-y-3">
              <a
                href="mailto:hello@catolabs.ai"
                className="text-sm text-foreground/60 hover:text-gold transition-colors block"
                data-magnetic
              >
                hello@catolabs.ai
              </a>
              <p className="text-sm text-foreground/40">San Francisco, CA</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-foreground/5">
          <p className="text-[11px] text-foreground/30 tracking-wide">
            © {currentYear} Cato Labs. All rights reserved.
          </p>

          <div className="flex items-center gap-8">
            <Link
              href="#"
              className="text-[11px] text-foreground/30 hover:text-foreground/60 transition-colors tracking-wide"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-[11px] text-foreground/30 hover:text-foreground/60 transition-colors tracking-wide"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Large decorative text */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
        <motion.div
          className="text-[20vw] font-serif text-foreground/[0.02] leading-none whitespace-nowrap"
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          Cato Labs • Architecting Intelligence • Cato Labs • Architecting Intelligence •
        </motion.div>
      </div>
    </footer>
  )
}
