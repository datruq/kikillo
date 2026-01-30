"use client"

import { ExternalLink, ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "TQH",
    category: "Mental health podcast",
    description:
      "Helped a podcast company expand into new markets, increasing revenue and followers.",
    image: "/tqh.png",
    url: "https://www.youtube.com/@tenemosquehablar_co",
  },
  {
    title: "Nuvvata",
    category: "Software development",
    description:
      "Software developer, working with modular object-oriented programming, algorithms, and data structures. Immersed in all phases of the software development lifecycle.",
    image: "/nuvve.png",
    url: "https://fermataenergy.com/",
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 bg-background relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-4">
            Portfolio
          </span>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            Transformative results{" "}
            <span className="gradient-text">across industries</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A selection of projects that showcase our approach to solving
            complex business challenges.
          </p>
        </div>

        {/* Bento-style grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm cursor-pointer transition-all duration-500 hover:border-white/20 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-primary/5"
              onClick={() =>
                window.open(project.url, "_blank", "noopener,noreferrer")
              }
            >
              <div className="overflow-hidden aspect-[4/3]">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6 md:p-8 relative">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  {project.category}
                </span>
                <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mt-2 mb-3 flex items-center gap-2 group-hover:gradient-text transition-all duration-300">
                  {project.title}
                  <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:-translate-y-0 transition-all duration-300" />
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base max-w-2xl">
                  {project.description}
                </p>
              </div>
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 border border-white/10">
                <ExternalLink className="w-4 h-4 text-foreground" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
