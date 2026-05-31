"use client"

import { useScrollReveal } from "@/hooks/use-scroll-reveal"

export function Contact() {
  const { ref, isVisible } = useScrollReveal()

  return (
    <section id="contact" className="bg-muted py-24 md:py-32" ref={ref}>
      <div className="mx-auto max-w-2xl px-6 text-center">
        <p
          className={`mb-3 text-sm uppercase tracking-[0.25em] text-muted-foreground transition-all duration-700 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          Contact
        </p>
        <h2
          className={`font-serif text-4xl font-light tracking-tight text-foreground md:text-5xl text-balance transition-all duration-700 ease-out delay-150 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          Ready to begin?
        </h2>
        <p
          className={`mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground transition-all duration-700 ease-out delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          Book a free 30-minute discovery call. No pressure, no commitment
          — just a conversation about where you are and where you want to be.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className={`mx-auto mt-12 max-w-md space-y-4 text-left transition-all duration-700 ease-out delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="first-name" className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">
                First Name
              </label>
              <input
                id="first-name"
                type="text"
                required
                className="w-full rounded-sm border border-input bg-card px-4 py-2.5 text-sm text-card-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </div>
            <div>
              <label htmlFor="last-name" className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">
                Last Name
              </label>
              <input
                id="last-name"
                type="text"
                required
                className="w-full rounded-sm border border-input bg-card px-4 py-2.5 text-sm text-card-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent focus:ring-1 focus:ring-accent"
              />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              className="w-full rounded-sm border border-input bg-card px-4 py-2.5 text-sm text-card-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              className="w-full resize-none rounded-sm border border-input bg-card px-4 py-2.5 text-sm text-card-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent focus:ring-1 focus:ring-accent"
              placeholder="Tell me a bit about what you're looking for..."
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-sm bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
