import { SmoothScroll } from "@/components/smooth-scroll"
import { MagneticCursor } from "@/components/magnetic-cursor"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { WorkSection } from "@/components/work-section"
import { ServicesSection } from "@/components/services-section"
import { IndustrySection } from "@/components/industry-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {/* Custom cursor - hidden on touch devices */}
        <div className="hidden md:block">
          <MagneticCursor />
        </div>

        <Navigation />

        <main>
          <HeroSection />
          <WorkSection />
          <ServicesSection />
          <IndustrySection />
          <AboutSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  )
}
