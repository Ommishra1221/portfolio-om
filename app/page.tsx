import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { SkillsSection } from '@/components/skills-section'
import { ProjectsSection } from '@/components/projects-section'
import { DSASection } from '@/components/dsa-section'
import { ContactSection } from '@/components/contact-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <div className="scroll-smooth">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <DSASection />
      <ContactSection />
      <Footer />
    </div>
  )
}
