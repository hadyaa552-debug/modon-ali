export default function LocationSection() {
  const distances = [
    { city: "الإسكندرية", km: "٢٠٠كم" },
    { city: "القاهرة", km: "٣٤٠كم" },
    { city: "مرسى مطروح", km: "٨٥كم" },
    { city: "الساحل الشمالي", km: "١٥٠كم" },
  ]

  return (
    <section id="location" className="py-20 lg:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold tracking-widest text-sm uppercase mb-3">الموقع</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">في قلب شبه جزيرة رأس الحكمة</h2>
          <p className="text-muted-foreground">يقع وادي يم في الموقع الأمثل داخل مشروع رأس الحكمة – على الساحل الشمالي الغربي لمصر</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/location-IrdtaoBnZUdWwRw3rgMMyqjiL4AEmY.webp"
              alt="خريطة موقع وادي يم" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-5 text-right">
            <div className="bg-card border border-border rounded-2xl p-5">
              <p className="font-bold text-foreground text-lg">وادي يم</p>
              <p className="text-muted-foreground text-sm mt-1">رأس الحكمة، الساحل الشمالي الغربي</p>
              <p className="text-muted-foreground text-sm">مرسى مطروح، مصر</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {distances.map((d, i) => (
                <div key={i} className="bg-card border border-border rounded-xl p-4 text-right">
                  <p className="text-2xl font-black text-primary">{d.km}</p>
                  <p className="text-sm text-muted-foreground mt-1">{d.city}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
