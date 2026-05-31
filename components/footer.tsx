"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function Footer() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.3 })

  return (
    <footer className="border-t border-border py-12" ref={ref}>
      <div
        className={`mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 md:flex-row md:justify-between transition-all duration-700 ease-out ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
        }`}
      >
        <a href="#" className="font-serif text-xl font-medium text-foreground">
          Eva Gibeau
        </a>

        <ul className="flex gap-6">
          {["About", "Services", "Testimonials", "Contact"].map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Eva Gibeau. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
