"use client"

import {
  BarChart3,
  Cog,
  Globe,
  Users,
  Lightbulb,
  Shield,
  ArrowUpRight,
} from "lucide-react"

const services = [
  {
    icon: BarChart3,
    title: "Strategic Planning",
    description:
      "Define your vision and roadmap with data-backed strategies that align with market opportunities and organizational capabilities.",
  },
  {
    icon: Cog,
    title: "Operational Excellence",
    description:
      "Streamline processes, reduce waste, and build resilient operations that scale with your growth ambitions.",
  },
  {
    icon: Globe,
    title: "Digital Transformation",
    description:
      "Modernize your technology stack and business models to compete in the digital-first economy.",
  },
  {
    icon: Users,
    title: "Organizational Design",
    description:
      "Build high-performing teams and cultures that drive innovation and sustainable competitive advantage.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Advisory",
    description:
      "Identify emerging opportunities and develop new products, services, and business models.",
  },
  {
    icon: Shield,
    title: "Risk & Compliance",
    description:
      "Navigate regulatory complexity and build robust governance frameworks that protect your business.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] via-transparent to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-4">
            Services
          </span>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            Comprehensive{" "}
            <span className="gradient-text">consulting solutions</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From strategy to execution, we provide end-to-end support to help
            you achieve your most ambitious goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur-sm hover:border-white/20 hover:bg-white/[0.06] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 flex items-center justify-center mb-6 border border-white/5 group-hover:from-cyan-500/30 group-hover:to-violet-500/30 transition-all duration-300">
                <service.icon className="w-6 h-6 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                {service.title}
                <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-cyan-400" />
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
