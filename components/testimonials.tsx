"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const testimonials = [
  {
    quote:
      "Working with Eva gave me the clarity I had been searching for. She has this rare ability to ask the exact question you need to hear.",
    name: "Sarah M.",
    role: "Creative Director",
  },
  {
    quote:
      "Eva helped me navigate one of the most challenging transitions of my life with grace and confidence. I cannot recommend her enough.",
    name: "James T.",
    role: "Entrepreneur",
  },
  {
    quote:
      "I came to Eva feeling stuck in every area of my life. Within three months, I had made changes I had been putting off for years.",
    name: "Lauren K.",
    role: "Marketing Executive",
  },
]

export function Testimonials() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal({ rootMargin: "0px 0px -40px 0px" })

  return (
    <section id="testimonials" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div ref={headerRef} className="text-center">
          <p
            className={`mb-3 text-sm uppercase tracking-[0.25em] text-muted-foreground transition-all duration-700 ease-out ${
              headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Testimonials
          </p>
          <h2
            className={`mx-auto max-w-2xl font-serif text-4xl font-light tracking-tight text-foreground md:text-5xl text-balance transition-all duration-700 ease-out delay-150 ${
              headerVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            Words from those who have walked this path
          </h2>
        </div>

        <div ref={cardsRef} className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className={`flex flex-col rounded-sm border border-border bg-card p-8 transition-all duration-700 ease-out ${
                cardsVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: cardsVisible ? `${i * 150}ms` : "0ms" }}
            >
              <blockquote className="flex-1 font-serif text-lg italic leading-relaxed text-card-foreground">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-6">
                <p className="text-sm font-medium text-card-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
