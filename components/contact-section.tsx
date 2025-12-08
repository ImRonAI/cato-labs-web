"use client"

import type React from "react"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"

export function ContactSection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formState)
  }

  return (
    <section id="contact" ref={containerRef} className="relative py-32 md:py-48 bg-secondary/30">
      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-gold/[0.03] to-transparent" />

      <div className="relative px-6 md:px-12 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[11px] tracking-[0.4em] uppercase text-gold mb-6 block">Get in Touch</span>

            <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-foreground mb-8">
              Let's Build
              <br />
              <span className="text-foreground/40">Together</span>
            </h2>

            <p className="text-foreground/60 leading-relaxed max-w-md mb-12">
              Ready to explore how AI can transform your organization? We'd love to hear about your vision. Every great
              partnership begins with a conversation.
            </p>

            {/* Contact details */}
            <div className="space-y-8">
              <div>
                <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/40 block mb-2">Email</span>
                <a
                  href="mailto:hello@catolabs.ai"
                  className="text-lg text-foreground hover:text-gold transition-colors"
                  data-magnetic
                >
                  hello@catolabs.ai
                </a>
              </div>

              <div>
                <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/40 block mb-2">Location</span>
                <p className="text-foreground/70">San Francisco, CA</p>
              </div>

              <div>
                <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/40 block mb-3">Connect</span>
                <div className="flex gap-4">
                  {["LinkedIn", "Twitter", "GitHub"].map((platform) => (
                    <a
                      key={platform}
                      href="#"
                      className="px-4 py-2 border border-foreground/10 text-[11px] tracking-[0.2em] uppercase text-foreground/60 hover:text-foreground hover:border-foreground/30 transition-all"
                      data-magnetic
                    >
                      {platform}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Name field */}
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full bg-transparent border-b border-foreground/20 py-4 text-foreground placeholder-transparent peer focus:outline-none focus:border-gold transition-colors"
                  placeholder="Name"
                  required
                />
                <label
                  htmlFor="name"
                  className="absolute left-0 -top-3 text-[11px] tracking-[0.2em] uppercase text-foreground/40 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:tracking-normal peer-focus:-top-3 peer-focus:text-[11px] peer-focus:tracking-[0.2em] transition-all"
                >
                  Name
                </label>
              </div>

              {/* Email field */}
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full bg-transparent border-b border-foreground/20 py-4 text-foreground placeholder-transparent peer focus:outline-none focus:border-gold transition-colors"
                  placeholder="Email"
                  required
                />
                <label
                  htmlFor="email"
                  className="absolute left-0 -top-3 text-[11px] tracking-[0.2em] uppercase text-foreground/40 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:tracking-normal peer-focus:-top-3 peer-focus:text-[11px] peer-focus:tracking-[0.2em] transition-all"
                >
                  Email
                </label>
              </div>

              {/* Company field */}
              <div className="relative">
                <input
                  type="text"
                  id="company"
                  value={formState.company}
                  onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                  className="w-full bg-transparent border-b border-foreground/20 py-4 text-foreground placeholder-transparent peer focus:outline-none focus:border-gold transition-colors"
                  placeholder="Company"
                />
                <label
                  htmlFor="company"
                  className="absolute left-0 -top-3 text-[11px] tracking-[0.2em] uppercase text-foreground/40 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:tracking-normal peer-focus:-top-3 peer-focus:text-[11px] peer-focus:tracking-[0.2em] transition-all"
                >
                  Company (Optional)
                </label>
              </div>

              {/* Message field */}
              <div className="relative">
                <textarea
                  id="message"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  rows={4}
                  className="w-full bg-transparent border-b border-foreground/20 py-4 text-foreground placeholder-transparent peer focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Message"
                  required
                />
                <label
                  htmlFor="message"
                  className="absolute left-0 -top-3 text-[11px] tracking-[0.2em] uppercase text-foreground/40 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:tracking-normal peer-focus:-top-3 peer-focus:text-[11px] peer-focus:tracking-[0.2em] transition-all"
                >
                  Tell us about your project
                </label>
              </div>

              {/* Submit button */}
              <motion.button
                type="submit"
                className="group relative w-full py-6 bg-foreground text-background text-sm tracking-[0.2em] uppercase overflow-hidden"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                data-magnetic
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-foreground">
                  Send Inquiry
                </span>
                <motion.div
                  className="absolute inset-0 bg-gold"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                />
              </motion.button>

              <p className="text-[11px] text-foreground/40 text-center">We typically respond within 24 hours</p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
