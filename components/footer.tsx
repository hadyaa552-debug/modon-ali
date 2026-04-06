export default function Footer() {
  const phone = "+201107344422"
  const msg = encodeURIComponent("مرحباً، أنا مهتم بمشروع وادي يم رأس الحكمة وأريد معرفة المزيد")
  return (
    <footer className="bg-card border-t border-border py-10 pb-24 lg:pb-10">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 text-center space-y-6">
        <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/modon-logo-CURW6xTO-FxUz4QUSAT071R0a5o4oMjJtgZenDV.png" alt="مدن للتطوير" className="h-8 mx-auto" />
        <div className="flex items-center justify-center gap-6 flex-wrap">
          <a href={`https://wa.me/201107344422?text=${msg}`} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-green-500 hover:text-green-400 text-sm font-medium transition-colors">
            واتساب – راسلنا
          </a>
          <span className="text-border">|</span>
          <a href={`tel:${phone}`} className="flex items-center gap-2 text-primary hover:text-primary/80 text-sm font-medium transition-colors">
            اتصل بنا – {phone}
          </a>
        </div>
        <p className="text-muted-foreground text-xs">جميع الحقوق محفوظة © مدن للتطوير العقاري 2026 | وادي يم – رأس الحكمة</p>
      </div>
    </footer>
  )
}
