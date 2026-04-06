"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const [formData, setFormData] = useState({ name: "", phone: "", unit: "" })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await fetch("https://formsubmit.co/ajax/apkzoz85@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          "نوع الوحدة": formData.unit || "لم يتم التحديد",
          _subject: "استفسار جديد – وادي يم رأس الحكمة",
          _captcha: "false",
          _template: "table",
        }),
      })
      if (response.ok) {
        toast({ title: "تم الإرسال بنجاح!", description: "سيتواصل معك أحد مستشارينا قريباً" })
        setFormData({ name: "", phone: "", unit: "" })
      } else throw new Error()
    } catch {
      toast({ title: "حدث خطأ", description: "يرجى المحاولة مرة أخرى", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={`bg-card/80 backdrop-blur-md border border-border rounded-2xl p-6 ${compact ? "" : "shadow-2xl"}`}>
      {!compact && (
        <div className="mb-5 text-center">
          <h3 className="text-xl font-bold text-foreground">سجل بياناتك</h3>
          <p className="text-muted-foreground text-sm mt-1">سيتواصل معك أحد مستشارينا في أقرب وقت ممكن</p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-3">
        <Input placeholder="الاسم الكريم *" value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required className="text-right h-11 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground" />
        <Input type="tel" placeholder="رقم الهاتف *" value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          required className="text-right h-11 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground" dir="ltr" />
        <Select value={formData.unit} onValueChange={(v) => setFormData({ ...formData, unit: v })}>
          <SelectTrigger className="h-11 text-right bg-secondary/50 border-border text-foreground w-full">
            <SelectValue placeholder="نوع الوحدة" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="studio">استوديو</SelectItem>
            <SelectItem value="1br">شقة 1 غرفة نوم</SelectItem>
            <SelectItem value="2br">شقة 2 غرفة نوم</SelectItem>
            <SelectItem value="3br">شقة 3 غرف نوم</SelectItem>
            <SelectItem value="villa">فيلا</SelectItem>
            <SelectItem value="townhouse">تاون هاوس</SelectItem>
          </SelectContent>
        </Select>
        <Button type="submit" disabled={loading}
          className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base">
          {loading ? "جاري الإرسال..." : "احجز الآن"}
        </Button>
      </form>
    </div>
  )
}
