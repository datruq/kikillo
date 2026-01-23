import { Linkedin, X } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-12 px-6 bg-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <a href="/" className="flex items-center">
              <img src="/kikillo.png" alt="Kikillo" className="h-8" />
            </a>
            <a href="/" className="text-xl font-medium text-background tracking-tight">
              Kikillo<span className="text-primary"></span>
            </a>
          </div>
          <div className="flex items-center gap-8">
            <nav className="hidden md:flex items-center gap-6">
              <a href="#portfolio" className="text-sm text-background/70 hover:text-background transition-colors">
                Portfolio
              </a>
              <a href="#contact" className="text-sm text-background/70 hover:text-background transition-colors">
                Contact
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://x.com/datruq"
              className="w-10 h-10 rounded-full border border-background/20 flex items-center justify-center text-background/70 hover:text-background hover:border-background/50 transition-colors"
              aria-label="X"
            >
              <X className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/50">
            &copy; {new Date().getFullYear()} Kikillo Consulting LLC. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-background/50 hover:text-background/70 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-background/50 hover:text-background/70 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
