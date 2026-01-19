"use client"

import { ExternalLink } from "lucide-react"

const projects = [
  {
    title: "Global Tech Expansion",
    category: "Strategy",
    description: "Helped a SaaS company expand into 12 new markets, increasing revenue by 340%.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  },
  {
    title: "Supply Chain Optimization",
    category: "Operations",
    description: "Restructured logistics for a Fortune 500 retailer, reducing costs by $50M annually.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
  },
  {
    title: "Digital Transformation",
    category: "Technology",
    description: "Led end-to-end digital transformation for a legacy financial institution.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
  {
    title: "M&A Integration",
    category: "Finance",
    description: "Managed post-merger integration of two healthcare giants, creating $800M in synergies.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
  },
  {
    title: "Sustainability Initiative",
    category: "ESG",
    description: "Developed carbon-neutral roadmap for energy company, achieving goals 3 years early.",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop",
  },
  {
    title: "Market Entry Strategy",
    category: "Growth",
    description: "Guided fintech startup through Series B to unicorn status within 18 months.",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&h=400&fit=crop",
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg border border-border bg-background cursor-pointer transition-all duration-300 hover:border-primary"
            >
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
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
