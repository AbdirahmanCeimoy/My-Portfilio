"use client"

import Image from "next/image"
import { Github, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { projects } from "@/lib/data"

// ─── Visual config for featured cards (when no image is provided) ───────────
const featuredVisuals = [
  {
    gradient: "from-blue-500/20 via-blue-500/10 to-transparent",
    dot: "bg-blue-500",
    watermark: "text-blue-500/[0.06]",
  },
  {
    gradient: "from-violet-500/20 via-violet-500/10 to-transparent",
    dot: "bg-violet-500",
    watermark: "text-violet-500/[0.06]",
  },
]

// Gradient placeholders for regular cards without an image
const cardGradients = [
  "from-blue-500/10 to-indigo-500/10",
  "from-violet-500/10 to-purple-500/10",
  "from-emerald-500/10 to-green-500/10",
]

export default function ProjectsSection() {
  const featured = projects.filter((p) => p.featured)
  const regular = projects.filter((p) => !p.featured)

  return (
    <section className="bg-muted/40 py-16 md:py-24" id="projects">
      <div className="max-w-7xl mx-auto px-2 py-4">

        {/* Section header */}
        <div className="text-center mb-14">
          <h2 className="text-sm font-semibold text-primary mb-2 tracking-wide uppercase">Portfolio</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Featured Projects</h3>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto text-sm md:text-base">
            End-to-end systems built for real organizations — from enterprise management platforms
            to machine learning solutions.
          </p>
        </div>

        {/* ── Featured projects — 2-column grid ─────────────────────────────── */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {featured.map((project, idx) => {
            const visual = featuredVisuals[idx] ?? featuredVisuals[0]
            return (
              <div
                key={project.title}
                className="group flex flex-col rounded-3xl border border-border bg-card shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Visual panel — fixed h-52 so both featured cards are identical height */}
                <div className="relative h-52 overflow-hidden flex-shrink-0">
                  {project.image ? (
                    <>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      {/* Dark gradient overlay so text is readable */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                      <span className="absolute bottom-4 left-5 text-xs font-bold uppercase tracking-widest text-white/90">
                        {project.category}
                      </span>
                    </>
                  ) : (
                    <div className={`h-full p-7 bg-gradient-to-br ${visual.gradient} relative`}>
                      <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-5">
                        {project.category}
                      </span>
                      <div className="space-y-2">
                        {project.tech.slice(0, 4).map((t) => (
                          <div key={t} className="flex items-center gap-2.5 text-sm font-mono text-muted-foreground">
                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${visual.dot}`} />
                            {t}
                          </div>
                        ))}
                      </div>
                      <div className={`absolute -bottom-5 -right-2 text-[100px] font-black leading-none select-none pointer-events-none ${visual.watermark}`}>
                        {String(idx + 1).padStart(2, "0")}
                      </div>
                    </div>
                  )}
                </div>

                {/* Content area */}
                <div className="p-6 md:p-7 flex flex-col flex-1 space-y-4">
                  <span className="inline-flex w-fit text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                    Featured
                  </span>

                  <div>
                    <h3 className="text-xl font-bold leading-snug mb-2">{project.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{project.overview}</p>
                  </div>

                  {/* Challenge / Solution / Impact */}
                  <div className="space-y-2 py-4 border-t border-border">
                    {(
                      [
                        { label: "Challenge", text: project.challenge },
                        { label: "Solution", text: project.solution },
                        { label: "Impact", text: project.impact },
                      ] as const
                    ).map(({ label, text }) => (
                      <p key={label} className="text-xs leading-relaxed">
                        <span className="font-bold text-primary uppercase tracking-wide">{label}:</span>{" "}
                        <span className="text-muted-foreground">{text}</span>
                      </p>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-wrap gap-2.5 mt-auto pt-1">
                    <Button size="sm" variant="outline" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-1.5 h-4 w-4" />
                        GitHub
                      </a>
                    </Button>
                    {project.liveUrl && (
                      <Button size="sm" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ArrowUpRight className="mr-1.5 h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* ── Regular projects — 3-column grid ──────────────────────────────── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {regular.map((project, idx) => (
            <div
              key={project.title}
              className="group flex flex-col rounded-2xl border border-border bg-card shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              {/* Image / placeholder panel — fixed h-40 so all cards are the same height */}
              <div className="relative h-40 overflow-hidden flex-shrink-0">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className={`h-full bg-gradient-to-br ${cardGradients[idx % cardGradients.length]} flex items-center justify-center`}>
                    <span className="text-6xl font-black text-foreground/10 select-none">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}
                {/* Category label pinned to the bottom */}
                <div className="absolute inset-x-0 bottom-0 px-4 py-2 bg-gradient-to-t from-black/50 to-transparent">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/90">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5 flex flex-col flex-1 space-y-3">
                <h3 className="text-base font-bold leading-snug">{project.title}</h3>

                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-3 flex-1">
                  {project.overview}
                </p>

                {/* Impact */}
                <div className="py-3 border-t border-border">
                  <p className="text-xs leading-relaxed">
                    <span className="font-bold text-primary uppercase tracking-wide">Impact: </span>
                    <span className="text-muted-foreground">{project.impact}</span>
                  </p>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium px-2 py-0.5 rounded-full bg-secondary border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button size="sm" variant="outline" asChild className="h-8 text-xs px-3">
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-1.5 h-3.5 w-3.5" />
                      GitHub
                    </a>
                  </Button>
                  {project.liveUrl && (
                    <Button size="sm" asChild className="h-8 text-xs px-3">
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ArrowUpRight className="mr-1.5 h-3.5 w-3.5" />
                        Live
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
