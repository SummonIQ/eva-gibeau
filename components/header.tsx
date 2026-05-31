"use client";

import { useState } from "react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 px-6 py-4 text-center left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <a
        href="#"
        className="font-serif text-2xl font-medium tracking-tight text-foreground"
      >
        Eva Gibeau
      </a>
    </header>
  );
}
