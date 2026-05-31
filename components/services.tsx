"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

const services = [
  {
    title: "1:1 Coaching",
    description:
      "Personalized sessions designed to help you identify blocks, set powerful intentions, and create sustainable change at your own pace.",
    features: ["Weekly 60-min sessions", "Between-session support", "Custom action plans"],
  },
  {
    title: "Group Programs",
    description:
      "Intimate group experiences that combine coaching, community, and accountability to accelerate your growth alongside like-minded individuals.",
    features: ["6-week transformative cohort", "Peer accountability circles", "Shared wisdom & support"],
  },
  {
    title: "VIP Intensive",
    description:
      "A focused half-day deep dive for those ready to make a significant leap. We will map your vision, clear obstacles, and build your roadmap in one powerful session.",
    features: ["3-hour deep dive session", "90-day strategic roadmap", "Two follow-up calls"],
  },
]

export function Services() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal()
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal({ rootMargin: "0px 0px -40px 0px" })

  return (
    <section id="services" className="bg-muted py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div ref={headerRef} className="text-center">
          <p
            className={`mb-3 text-sm uppercase tracking-[0.25em] text-muted-foreground transition-all duration-700 ease-out ${
              headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Services
          </p>
          <h2
            className={`mx-auto max-w-2xl font-serif text-4xl font-light tracking-tight text-foreground md:text-5xl text-balance transition-all duration-700 ease-out delay-150 ${
              headerVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            Tailored coaching for every stage of your journey
          </h2>
        </div>

        <div ref={cardsRef} className="mt-16 grid gap-8 md:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`flex flex-col rounded-sm border border-border bg-card p-8 transition-all duration-700 ease-out hover:shadow-lg ${
                cardsVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: cardsVisible ? `${i * 150}ms` : "0ms" }}
            >
              <h3 className="font-serif text-2xl font-medium text-card-foreground">
                {service.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <ul className="mt-6 space-y-2 border-t border-border pt-6">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-card-foreground"
                  >
                    <span className="inline-block h-1 w-1 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
