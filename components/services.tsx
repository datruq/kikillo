"use client"

import { 
  BarChart3, 
  Cog, 
  Globe, 
  Users, 
  Lightbulb, 
  Shield,
  ArrowUpRight
} from "lucide-react"

const services = [
  {
    icon: BarChart3,
    title: "Strategic Planning",
    description: "Define your vision and roadmap with data-backed strategies that align with market opportunities and organizational capabilities.",
  },
  {
    icon: Cog,
    title: "Operational Excellence",
    description: "Streamline processes, reduce waste, and build resilient operations that scale with your growth ambitions.",
  },
  {
    icon: Globe,
    title: "Digital Transformation",
    description: "Modernize your technology stack and business models to compete in the digital-first economy.",
  },
  {
    icon: Users,
    title: "Organizational Design",
    description: "Build high-performing teams and cultures that drive innovation and sustainable competitive advantage.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Advisory",
    description: "Identify emerging opportunities and develop new products, services, and business models.",
  },
  {
    icon: Shield,
    title: "Risk & Compliance",
    description: "Navigate regulatory complexity and build robust governance frameworks that protect your business.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-primary mb-4">Services</p>
          <h2 className="text-3xl md:text-5xl font-light text-secondary-foreground mb-4 text-balance">
            Comprehensive consulting solutions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From strategy to execution, we provide end-to-end support to help you achieve your most ambitious goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-lg bg-background border border-border hover:border-primary transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <service.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-3 flex items-center gap-2">
                {service.title}
                <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary" />
              </h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
