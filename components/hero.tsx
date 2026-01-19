"use client"

import { ArrowRight, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-background px-6 py-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border mb-8">
          <TrendingUp className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted-foreground">Trusted by 200+ businesses worldwide</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-foreground mb-6 text-balance">
          Strategic consulting for{" "}
          <span className="text-primary font-medium">modern enterprises</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          We help businesses navigate complexity, unlock growth, and achieve sustainable success through data-driven strategies and operational excellence.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base"
          >
            Schedule Consultation
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-border text-foreground hover:bg-secondary/50 px-8 py-6 text-base bg-transparent"
          >
            View Our Work
          </Button>
        </div>
        
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-12">
          <div>
            <p className="text-3xl md:text-4xl font-light text-foreground">15+</p>
            <p className="text-sm text-muted-foreground mt-1">Years Experience</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-light text-foreground">200+</p>
            <p className="text-sm text-muted-foreground mt-1">Projects Delivered</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-light text-foreground">$2B+</p>
            <p className="text-sm text-muted-foreground mt-1">Value Created</p>
          </div>
          <div>
            <p className="text-3xl md:text-4xl font-light text-foreground">98%</p>
            <p className="text-sm text-muted-foreground mt-1">Client Retention</p>
          </div>
        </div>
      </div>
    </section>
  )
}
