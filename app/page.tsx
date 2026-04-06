import Header from "@/components/header"
import Hero from "@/components/hero"
import AboutSection from "@/components/about-section"
import FeaturesSection from "@/components/features-section"
import GallerySection from "@/components/gallery-section"
import LocationSection from "@/components/location-section"
import PricesSection from "@/components/prices-section"
import ContactForm from "@/components/contact-form"
import WhatsAppWidget from "@/components/whatsapp-widget"
import MobileBottomBar from "@/components/mobile-bottom-bar"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <AboutSection />
      <FeaturesSection />
      <GallerySection />
      <LocationSection />
      <PricesSection />

      {/* Contact Section */}
      <section id="contact" className="py-20 lg:py-32 bg-card/30">
        <div className="max-w-2xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-primary font-semibold tracking-widest text-sm uppercase mb-3">تواصل معنا</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">ابدأ رحلتك نحو وادي يم</h2>
            <p className="text-muted-foreground">سجّل بياناتك الآن وسيتواصل معك أحد مستشارينا لتزويدك بكامل التفاصيل والعروض المتاحة</p>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
      <WhatsAppWidget />
      <MobileBottomBar />
    </main>
  )
}
