"use client"

import { ExternalLink } from "lucide-react"

const projects = [
  {
    title: "TQH",
    category: "Mental health podcast",
    description: "Helped a podcast company expand into new markets, increasing revenue and followers.",
    image: "/tqh.png",
    url: "https://www.youtube.com/@tenemosquehablar_co",
  },
  {
    title: "Nuvvata",
    category: "Software development",
    description: "Software developer, working with modular object-oriented programming, algorithms, and data structures. Immersed in all phases of the software development lifecycle, going through Analysis, Frontend and Backend development",
    image: "/nuvve.png",
    url: "https://fermataenergy.com/",
  },
]

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-primary mb-4">Portfolio</p>
          <h2 className="text-3xl md:text-5xl font-light text-foreground mb-4 text-balance">
            Transformative results across industries
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of projects that showcase our approach to solving complex business challenges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg border border-border bg-secondary cursor-pointer transition-all duration-300 hover:border-primary"
              onClick={() => window.open(project.url, '_blank', 'noopener,noreferrer')}
            >
              <div className="aspect-[3/2] overflow-hidden bg-secondary">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-xs uppercase tracking-wider text-primary">{project.category}</span>
                <h3 className="text-xl font-medium text-foreground mt-2 mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
              </div>
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <ExternalLink className="w-4 h-4 text-primary-foreground" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
