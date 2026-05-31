"use client"

import Image from "next/image"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function Hero() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.1 })

  return (
    <section ref={ref} className="relative flex min-h-screen items-center pt-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:gap-16 lg:gap-24">
        {/* Text */}
        <div className="flex flex-col justify-center">
          <p
            className={`mb-4 text-sm uppercase tracking-[0.25em] text-muted-foreground transition-all duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Certified Life Coach
          </p>
          <h1
            className={`font-serif text-5xl font-light leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl text-balance transition-all duration-700 ease-out delay-150 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            Clarity begins with a single conversation
          </h1>
          <p
            className={`mt-6 max-w-md text-base leading-relaxed text-muted-foreground transition-all duration-700 ease-out delay-300 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            I help ambitious individuals move past uncertainty, reconnect with
            their purpose, and design a life that feels aligned and intentional.
          </p>
          <div
            className={`mt-10 flex flex-wrap gap-4 transition-all duration-700 ease-out delay-500 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <a
              href="#contact"
              className="rounded-sm bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Book a Free Discovery Call
            </a>
            <a
              href="#about"
              className="rounded-sm border border-border px-7 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Image */}
        <div
          className={`relative flex items-center justify-center transition-all duration-1000 ease-out delay-300 ${
            isVisible ? "translate-y-0 scale-100 opacity-100" : "translate-y-12 scale-[0.97] opacity-0"
          }`}
        >
          <div className="relative aspect-[3/4] w-full max-w-md overflow-hidden rounded-sm">
            <Image
              src="/images/eva-portrait.jpg"
              alt="Eva Gibeau, life coach"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
