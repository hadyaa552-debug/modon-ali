export default function AboutSection() {
  const stats = [
    { value: "٣٥٠٠", unit: "فدان", label: "المساحة الإجمالية لرأس الحكمة" },
    { value: "٣٥", unit: "كم", label: "طول الواجهة البحرية" },
    { value: "+٢٥", unit: "مليار دولار", label: "حجم الاستثمار الإجمالي" },
    { value: "٢٠٠", unit: "كم", label: "المسافة عن القاهرة" },
  ]

  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Partnership Banner */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gallery-2-m_ze3mGK-cnCgw9dY7X6OOcDg4EJk11aCAvIejd.webp"
              alt="توقيع الشراكة" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            <div className="absolute bottom-4 right-4 text-right">
              <p className="text-primary text-sm font-semibold">شراكة استراتيجية تاريخية</p>
            </div>
          </div>
          <div className="text-right space-y-5">
            <p className="text-primary font-semibold tracking-widest text-sm uppercase">عن المشروع</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">وادي يم – جوهرة رأس الحكمة</h2>
            <div className="w-12 h-0.5 bg-primary mr-0 ml-auto" />
            <div className="space-y-3 text-muted-foreground leading-relaxed">
              <p>وادي يم هو المشروع الرائد لشركة مدن للتطوير العقاري ضمن مشروع رأس الحكمة العملاق – أحد أكبر مشاريع التطوير الساحلي في منطقة الشرق الأوسط وشمال أفريقيا.</p>
              <p>يقع المشروع في الموقع الأمثل بشبه جزيرة رأس الحكمة، مطلًا على المياه الفيروزية للبحر المتوسط، ويضم وحدات سكنية فاخرة متعددة الأنواع تلبي تطلعات أرقى فئات المستثمرين والمقيمين.</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="bg-card border border-border rounded-2xl p-6 text-center">
              <div className="text-4xl font-black text-primary mb-1">{s.value}</div>
              <div className="text-sm font-semibold text-foreground mb-1">{s.unit}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
