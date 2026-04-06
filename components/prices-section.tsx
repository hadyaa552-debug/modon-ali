"use client"

import { useState } from "react"
import ContactForm from "@/components/contact-form"

const units = [
  { rooms: "١ غرفة نوم", area: "93 م²", price: "تبدأ من 14 مليون جنيه" },
  { rooms: "٢ غرفة نوم", area: "145 م²", price: "تبدأ من 23 مليون جنيه" },
  { rooms: "٣ غرف نوم", area: "193 م²", price: "تبدأ من 32 مليون جنيه" },
]

export default function PricesSection() {
  return (
    <section id="prices" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold tracking-widest text-sm uppercase mb-3">الوحدات المتاحة</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">اختر وحدتك المثالية</h2>
          <span className="inline-block bg-primary/15 border border-primary/30 text-primary px-4 py-1.5 rounded-full text-sm font-medium">تسليم خلال ٤ سنوات</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {units.map((u, i) => (
            <a key={i} href="#contact"
              className="bg-card border border-border hover:border-primary/50 rounded-2xl p-8 text-right transition-all hover:-translate-y-1 group block">
              <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{u.rooms}</h3>
              <p className="text-3xl font-black text-primary mb-2">{u.area}</p>
              <p className="text-muted-foreground text-sm">{u.price}</p>
            </a>
          ))}
        </div>

        {/* Payment & Inclusions */}
        <div className="grid lg:grid-cols-2 gap-6 mb-16">
          <div className="bg-card border border-border rounded-2xl p-6 text-right">
            <h3 className="font-bold text-foreground mb-4 text-lg">مميزات مشمولة</h3>
            <ul className="space-y-2">
              {["تسليم كامل التشطيب", "تكييف مركزي مشمول", "مطابخ جاهزة"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 justify-end text-muted-foreground text-sm">
                  <span>{item}</span>
                  <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-card border border-border rounded-2xl p-6 text-right">
            <h3 className="font-bold text-foreground mb-4 text-lg">خطة السداد</h3>
            <ul className="space-y-2">
              {["5% مقدم عند الحجز", "5% بعد 3 أشهر", "أقساط تمتد حتى 8 سنوات"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 justify-end text-muted-foreground text-sm">
                  <span>{item}</span>
                  <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
