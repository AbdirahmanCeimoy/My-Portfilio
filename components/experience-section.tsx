"use client"

import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { experiences } from "@/lib/data"

const badgeColors: Record<string, string> = {
  gold: "bg-yellow-500/10 text-yellow-600 border-yellow-500/30",
  silver: "bg-gray-400/10 text-gray-500 border-gray-400/30",
  blue: "bg-blue-500/10 text-blue-600 border-blue-500/30",
  green: "bg-green-500/10 text-green-600 border-green-500/30",
}

const dotColors: Record<string, string> = {
  gold: "bg-yellow-500",
  silver: "bg-gray-400",
  blue: "bg-blue-500",
  green: "bg-green-500",
}

export default function ExperienceSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30" id="experience">
      <div className="max-w-7xl mx-auto px-2 py-4">

        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary mb-2 tracking-wide uppercase">Career</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Experience</h3>
          <p className="text-muted-foreground mt-4">Professional growth and milestones</p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical timeline line */}
          <div className="absolute left-4 top-6 bottom-6 w-px bg-border" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative pl-14">

                {/* Dot on the timeline */}
                <div
                  className={`absolute left-2 top-6 w-4 h-4 rounded-full border-2 border-background z-10 shadow-sm ${dotColors[exp.badgeType]}`}
                />

                {/* Card */}
                <div className="rounded-2xl border border-border bg-card shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 overflow-hidden">
                  <div className="p-6 md:p-8">

                    {/* Header row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-muted-foreground/60 tabular-nums">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <Badge className={`${badgeColors[exp.badgeType]} font-semibold text-xs px-3 py-1`}>
                          {exp.badge}
                        </Badge>
                      </div>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold leading-tight mb-1">{exp.title}</h3>
                    <p className="text-primary font-medium text-sm mb-5">{exp.role}</p>

                    {/* Achievement highlight */}
                    <div className="mb-5 flex items-start gap-3 px-4 py-3 rounded-xl bg-primary/5 border border-primary/10">
                      <div className="w-0.5 self-stretch rounded-full bg-primary/40 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Achievement</p>
                        <p className="text-sm text-foreground font-medium leading-snug">{exp.achievement}</p>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-6">{exp.description}</p>

                    {/* Image grid — h-44 md:h-56 matches original size */}
                    <div className="grid grid-cols-3 gap-3">
                      {exp.images.map((src, i) => (
                        <div
                          key={i}
                          className="relative h-44 md:h-56 rounded-xl overflow-hidden border border-border group"
                        >
                          <Image
                            src={src || "/placeholder.svg"}
                            alt={`${exp.title} — image ${i + 1}`}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
