import { Waves, Home, Anchor, Club, ShoppingBag, GraduationCap, Heart, Shield } from "lucide-react"

const features = [
  { icon: Waves, title: "شاطئ خاص", desc: "واجهة بحرية مباشرة مع شواطئ رملية خاصة بيضاء" },
  { icon: Home, title: "فلل وشقق فاخرة", desc: "وحدات سكنية متنوعة بتصاميم عصرية راقية" },
  { icon: Anchor, title: "مارينا ويخوت", desc: "مرسى خاص للقوارب واليخوت مع خدمات متكاملة" },
  { icon: Club, title: "ملاعب جولف", desc: "ملاعب جولف دولية بإطلالات بانورامية على البحر" },
  { icon: ShoppingBag, title: "مراكز تجارية", desc: "مجمعات تسوق راقية ومطاعم عالمية متنوعة" },
  { icon: GraduationCap, title: "مدارس دولية", desc: "مؤسسات تعليمية وصحية بمستوى عالمي" },
  { icon: Heart, title: "سبا وعافية", desc: "مراكز سبا وصحة عالمية المستوى ونوادي رياضية فاخرة" },
  { icon: Shield, title: "أمن متكامل", desc: "نظام أمان متكامل وبوابات مراقبة على مدار الساعة" },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold tracking-widest text-sm uppercase mb-3">المميزات والخدمات</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">حياة متكاملة على ضفاف البحر</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">مجمع متكامل يوفر كل ما تحتاجه للعيش والترفيه والراحة في بيئة طبيعية ساحرة</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={i} className="bg-card border border-border rounded-2xl p-6 text-right hover:border-primary/50 transition-colors group">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
