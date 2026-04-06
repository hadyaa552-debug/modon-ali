"use client"

import { useState } from "react"
import { X } from "lucide-react"

const images = [
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4220.PNG-p1a3NcQHkvSdkRIiS7MEpXbQFuQ2rq.png", alt: "شاطئ وادي يم" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4226.PNG-KXTlPLDGYlTStkdoBFz2wjZISc0WHO.png", alt: "إطلالة بحرية عند الغروب" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4228.PNG-LpV9vdIi4VpkrVh5f4b6ybCb748cRd.png", alt: "حمام السباحة" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4225.PNG-wZ2QFy6wpdOyKvscC31uDN6xKzpdd0.png", alt: "ساحة المشروع" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4227.PNG-uqXXtovUDwTNNFuZNmgI1yYat8r7vL.png", alt: "منطقة المطاعم والمحلات" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4230.PNG-6iUjwzWdmy6tIwU7slFw1fJ6kaCpet.png", alt: "إطلالة البلفار من الشرفة" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4229.PNG-WiMKke0VTJyOMfcbOK7LeHYu3qRHLr.png", alt: "منطقة رياضية ونادي صحي" },
  { src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_4221.PNG-IhA2lLSEOp2z8fGf5te0FBSTIxXVVL.png", alt: "كافيه خارجي بإطلالة بحرية" },
]

export default function GallerySection() {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <section id="gallery" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold tracking-widest text-sm uppercase mb-3">معرض الصور</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground">اكتشف جمال وادي يم</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {images.map((img, i) => (
            <div key={i}
              className={`relative overflow-hidden rounded-xl cursor-pointer group ${i === 0 ? "col-span-2 row-span-2" : ""}`}
              onClick={() => setSelected(img.src)}>
              <img src={img.src} alt={img.alt}
                className={`w-full object-cover group-hover:scale-105 transition-transform duration-500 ${i === 0 ? "aspect-square" : "aspect-[4/3]"}`} />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors" />
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-background/95 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <button className="absolute top-4 right-4 bg-card border border-border rounded-full p-2 text-foreground" onClick={() => setSelected(null)}>
            <X className="w-6 h-6" />
          </button>
          <img src={selected} alt="" className="max-w-5xl max-h-[85vh] object-contain rounded-2xl" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  )
}
