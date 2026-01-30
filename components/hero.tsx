"use client"

import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-mesh px-6 py-24 pt-28">
      {/* Floating gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/20 blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-500/20 blur-[100px] animate-float-slow" />
        <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full bg-fuchsia-500/15 blur-[80px] animate-pulse-glow" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-muted-foreground">
            Trusted by US based businesses 🇺🇸
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-foreground mb-6 text-balance leading-[1.05]">
          Strategic consulting for{" "}
          <span className="gradient-text">modern enterprises</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
          We help businesses navigate complexity, unlock growth, and achieve
          sustainable success through data-driven strategies and operational
          excellence.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-20">
          <Button
            asChild
            size="lg"
            className="rounded-full px-8 py-6 text-base font-semibold bg-white text-background hover:bg-white/90 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 hover:scale-[1.02]"
          >
            <a href="#contact">
              Let&apos;s talk
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-8 py-6 text-base font-semibold border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-sm"
          >
            <a href="#portfolio">View work</a>
          </Button>
        </div>

        {/* Stats - bento style */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto">
          {[
            { value: "15+", label: "Years Experience" },
            { value: "10", label: "Trusted companies" },
            { value: "98%", label: "Client Retention" },
          ].map((stat, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 text-center hover:border-white/20 hover:bg-white/[0.07] transition-all duration-300"
            >
              <p className="font-display text-3xl md:text-4xl font-bold text-foreground group-hover:gradient-text transition-all duration-300">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
