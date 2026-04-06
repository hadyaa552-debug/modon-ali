"use client"

import { useEffect, useState } from "react"
import ContactForm from "@/components/contact-form"

export default function Hero() {
  const [visible, setVisible] = useState(false)
  useEffect(() => { setVisible(true) }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0">
        <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/herobg.webp-bthqANwGJ1mFMiF9IluoZeSQ8sk32L.jpeg"
          alt="وادي يم" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-l from-background/95 via-background/60 to-background/20" />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-8 w-full pt-20 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Right - Text */}
          <div className={`space-y-6 text-right transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            {/* Logos */}
            <div className="flex items-center gap-4 justify-end flex-wrap">
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ras%20el%20hekma%20logo-nCmpxkU8XMgaRB6tZH2K1Jawchd91O.png" alt="رأس الحكمة" className="h-10 w-auto" />
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/modon-logo-CURW6xTO-FxUz4QUSAT071R0a5o4oMjJtgZenDV.png" alt="مدن" className="h-8 w-auto" />
            </div>
            <div>
              <p className="text-primary font-semibold tracking-widest text-sm uppercase mb-2">مدن للتطوير + ADQ</p>
              <h1 className="text-6xl lg:text-8xl font-black text-foreground leading-none mb-2">وادي يم</h1>
              <h2 className="text-2xl lg:text-3xl font-bold text-primary">رأس الحكمة</h2>
            </div>
            <p className="text-muted-foreground text-base leading-relaxed max-w-lg mr-auto lg:mr-0">
              تجربة حياة استثنائية على شاطئ البحر المتوسط – مشروع فاخر يجمع بين أرقى معايير التصميم العمراني والطبيعة البكر لرأس الحكمة.
            </p>
            <div className="flex flex-wrap gap-3 justify-end">
              {["واجهة بحرية مباشرة", "شراكة ADQ الإماراتية", "وحدات سكنية وفلل فاخرة"].map((tag, i) => (
                <span key={i} className="bg-primary/15 border border-primary/30 text-primary px-4 py-1.5 rounded-full text-sm font-medium">{tag}</span>
              ))}
            </div>
          </div>

          {/* Left - Form */}
          <div className={`transition-all duration-1000 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
