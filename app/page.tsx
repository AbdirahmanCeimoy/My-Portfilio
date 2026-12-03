"use client"

import { useState } from "react"
import Image from "next/image"
import { Menu, X, Github, Linkedin, Facebook, MessageCircle, Server, Database, Brain, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import ContactForm from "@/components/contact-form"
import ExperienceSection from "@/components/experience-section"
import ProjectsSection from "@/components/projects-section"
import { technologies, navLinks, socialLinks, contactInfo } from "@/lib/data"

const CONTAINER = "max-w-7xl mx-auto px-2 py-4"

const ABOUT_SKILLS = [
  {
    Icon: Server,
    label: "Backend Engineering",
    desc: "Scalable APIs and server-side systems",
  },
  {
    Icon: Database,
    label: "Database Architecture",
    desc: "SQL & NoSQL data modeling",
  },
  {
    Icon: Brain,
    label: "Machine Learning",
    desc: "Predictive models and data pipelines",
  },
  {
    Icon: Layers,
    label: "Full-Stack Development",
    desc: "End-to-end application delivery",
  },
]

const HERO_SUMMARY =
  "Building scalable web applications, backend systems, machine learning solutions, and real-world digital products with a focus on performance, maintainability, and user experience."

export default function Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur border-b border-border z-50">
        <div className={`${CONTAINER} py-4`}>
          <div className="flex items-center justify-between">
            <div className="relative w-14 h-14 flex-shrink-0">
              <Image src="/images/loga.png" alt="Logo" fill className="object-contain" />
            </div>

            <div className="hidden md:flex gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile dropdown */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              mobileMenuOpen ? "max-h-64 opacity-100 pt-2 pb-1" : "max-h-0 opacity-0"
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-2 py-3 text-sm font-medium hover:text-primary transition-colors border-b border-border/50 last:border-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="w-full pt-32 pb-16 md:pt-40 md:pb-24" id="home">
        <div className={CONTAINER}>
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">

            {/* Text column */}
            <div className="space-y-6 order-2 md:order-1">
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-primary">
                  Backend-Focused Full-Stack Developer
                </p>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
                  Hello, I'm
                  <br />
                  <span className="text-primary">Abdirahman</span>
                  <br />
                  <span className="text-primary">Ceymoy</span>
                </h1>
              </div>

              {/* Animated word-by-word summary */}
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                {(() => {
                  const tokens = HERO_SUMMARY.split(/(\s+)/)
                  const perWord = 0.05
                  let wordIndex = 0
                  return tokens.map((tok, i) => {
                    if (tok.trim() === "") return <span key={i}>{tok}</span>
                    const el = (
                      <span
                        key={i}
                        className="word-anim"
                        style={{ animationDelay: `${wordIndex * perWord}s` }}
                      >
                        {tok}
                      </span>
                    )
                    wordIndex += 1
                    return el
                  })
                })()}
              </p>

              <div className="flex gap-3 flex-wrap pt-1">
                <Button size="lg" asChild>
                  <a href="#projects">View My Work</a>
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent" asChild>
                  <a href="#contact">Contact Me</a>
                </Button>
              </div>
            </div>

            {/* Image column */}
            <div className="flex justify-center order-1 md:order-2">
              <div className="relative w-full max-w-[280px] sm:max-w-sm md:max-w-md aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/maan.jpg"
                  alt="Abdirahman Ceymoy"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGIES ── */}
      <section className="bg-muted/50 py-12 md:py-16" id="technologies">
        <div className={CONTAINER}>
          <div className="text-center mb-10">
            <h2 className="text-sm font-semibold text-primary mb-2 tracking-wide uppercase">Stack</h2>
            <h3 className="text-3xl md:text-4xl font-bold">Technologies</h3>
            <p className="text-muted-foreground mt-3 text-sm md:text-base">
              Tools and technologies I use to build production-ready systems
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {technologies.map((tech) => (
              <Card
                key={tech}
                className="p-5 flex items-center justify-center text-center hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default"
              >
                <p className="font-medium text-sm">{tech}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-16 md:py-24" id="about">
        <div className={CONTAINER}>
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">

            {/* Photo */}
            <div className="flex justify-center">
              <div className="relative w-64 h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border">
                <Image
                  src="/images/maanow-1.jpg"
                  alt="Abdirahman Ceymoy — Full-Stack Developer"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div>
                <h2 className="text-sm font-semibold text-primary mb-2 tracking-wide uppercase">About Me</h2>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">Who I Am</h3>
              </div>

              <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
                <p>
                  I'm{" "}
                  <strong className="text-foreground">Abdirahman Bashir Abdullahi</strong> —
                  a{" "}
                  <strong className="text-foreground">
                    Software Developer (Backend-Focused) & Machine Learning Specialist
                  </strong>
                  . A full-stack developer with a strong focus on backend systems and scalable
                  web applications, experienced in designing RESTful APIs, structuring databases,
                  and building real-world systems actively used in organizational environments.
                </p>
                <p>
                  I'm skilled in solving practical problems through clean architecture and
                  efficient backend logic. Currently, my primary professional focus is dedicated
                  to{" "}
                  <strong className="text-foreground">Machine Learning</strong> — rapidly expanding
                  my hands-on experience in predictive systems, intelligent application features,
                  and data-driven models.
                </p>
                <p>
                  Strong analytical thinking with proven ability to perform under pressure in
                  competitive and real-world environments — from solo development to
                  cross-functional team projects across Somalia's growing tech ecosystem.
                </p>
              </div>

              {/* Skill tiles */}
              <div className="grid grid-cols-2 gap-5 pt-2">
                {ABOUT_SKILLS.map(({ Icon, label, desc }) => (
                  <div key={label} className="space-y-2 group">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h4 className="font-bold text-sm">{label}</h4>
                    <p className="text-xs text-muted-foreground leading-snug">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <ExperienceSection />

      {/* ── PROJECTS ── */}
      <ProjectsSection />

      {/* ── CONTACT ── */}
      <section className="py-16 md:py-24" id="contact">
        <div className={CONTAINER}>
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div>
              <h2
                className="text-sm font-semibold text-primary mb-2 tracking-wide uppercase animate-fade-in-item"
                style={{ animationDelay: "0ms" }}
              >
                Get in touch
              </h2>
              <h3
                className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in-item"
                style={{ animationDelay: "120ms" }}
              >
                Ready to Start Your Project?
              </h3>
              <p
                className="text-base text-muted-foreground leading-relaxed animate-fade-in-item"
                style={{ animationDelay: "240ms" }}
              >
                I'm always excited to take on new challenges and collaborate on innovative projects.
                Let's discuss how we can work together.
              </p>
            </div>

            <ContactForm />

            <div className="flex flex-col gap-4 mt-4">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                {socialLinks.map((link) => {
                  const icons: Record<string, React.ElementType> = { Github, Linkedin, Facebook }
                  const Icon = icons[link.icon] ?? Github
                  return (
                    <Button key={link.href} size="lg" asChild variant="outline" className="px-4">
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                      >
                        <Icon className="h-5 w-5 text-muted-foreground" />
                        <span className="text-sm">{link.label}</span>
                      </a>
                    </Button>
                  )
                })}
              </div>
              <div className="flex items-center justify-center">
                <Button size="lg" asChild variant="outline">
                  <a
                    href={`https://wa.me/${contactInfo.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp
                  </a>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Prefer email? Reach me at{" "}
                <a href={`mailto:${contactInfo.email}`} className="text-primary hover:underline">
                  {contactInfo.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-border py-8">
        <div className={`${CONTAINER} text-center text-sm text-muted-foreground`}>
          <p>
            © 2025 Abdirahman <span className="italic">Ceymoy</span>. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  )
}
