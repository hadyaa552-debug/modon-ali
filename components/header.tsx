"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

const navItems = [
  { label: "عن المشروع", href: "#about" },
  { label: "المميزات", href: "#features" },
  { label: "صور المشروع", href: "#gallery" },
  { label: "الموقع", href: "#location" },
  { label: "الأسعار", href: "#prices" },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", fn)
    return () => window.removeEventListener("scroll", fn)
  }, [])

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/95 backdrop-blur-lg border-b border-border shadow-lg" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 lg:h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/modon-logo-CURW6xTO-FxUz4QUSAT071R0a5o4oMjJtgZenDV.png" alt="مدن للتطوير" className="h-8 w-auto" />
        </div>
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button key={item.href} onClick={() => scrollTo(item.href)}
              className="text-sm text-foreground/80 hover:text-primary transition-colors font-medium">
              {item.label}
            </button>
          ))}
        </nav>
        <button onClick={() => scrollTo("#contact")}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-bold transition-colors">
          سجل بياناتك
        </button>
      </div>
    </header>
  )
}
