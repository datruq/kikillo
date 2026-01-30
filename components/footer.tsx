"use client"

import { X } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-white/10 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <a href="/" className="flex items-center gap-3 group">
              <img
                src="/kikillo.png"
                alt="Kikillo"
                className="h-8 w-8 object-contain"
              />
              <span className="font-display text-xl font-bold text-foreground tracking-tight group-hover:opacity-90 transition-opacity">
                Kikillo<span className="gradient-text">.</span>
              </span>
            </a>
          </div>
          <nav className="flex items-center gap-8">
            <a
              href="#portfolio"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Portfolio
            </a>
            <a
              href="#services"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Services
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </a>
          </nav>
          <a
            href="https://x.com/datruq"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-300"
            aria-label="X"
          >
            <X className="w-4 h-4" />
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Kikillo Consulting LLC. All rights
            reserved.
          </p>
          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
