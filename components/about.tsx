"use client"

import Image from "next/image"
import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function About() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="about" className="py-24 md:py-32" ref={ref}>
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:gap-16 lg:gap-24">
        {/* Image */}
        <div
          className={`relative aspect-[4/5] w-full overflow-hidden rounded-sm transition-all duration-1000 ease-out ${
            isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
          }`}
        >
          <Image
            src="/images/eva-about.jpg"
            alt="Eva Gibeau working with a client"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center">
          <p
            className={`mb-3 text-sm uppercase tracking-[0.25em] text-muted-foreground transition-all duration-700 ease-out delay-100 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            About Eva
          </p>
          <h2
            className={`font-serif text-4xl font-light tracking-tight text-foreground md:text-5xl text-balance transition-all duration-700 ease-out delay-200 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            Guiding you toward the life you were meant to live
          </h2>
          <div
            className={`mt-6 space-y-4 text-base leading-relaxed text-muted-foreground transition-all duration-700 ease-out delay-300 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <p>
              With over a decade of experience in personal development and
              coaching, I have guided hundreds of individuals through
              life&apos;s most pivotal transitions. My approach is rooted in
              deep listening, evidence-based methods, and genuine care.
            </p>
            <p>
              I believe that transformation happens when we feel truly seen and
              supported. Whether you&apos;re navigating a career shift, seeking
              deeper relationships, or simply yearning for more meaning, I am
              here to walk alongside you.
            </p>
          </div>
          <div
            className={`mt-10 grid grid-cols-3 gap-6 border-t border-border pt-10 transition-all duration-700 ease-out delay-500 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <div>
              <p className="font-serif text-3xl font-medium text-foreground">500+</p>
              <p className="mt-1 text-sm text-muted-foreground">Clients Coached</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-foreground">12+</p>
              <p className="mt-1 text-sm text-muted-foreground">Years Experience</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-medium text-foreground">ICF</p>
              <p className="mt-1 text-sm text-muted-foreground">Certified Coach</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
