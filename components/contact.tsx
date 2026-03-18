"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Phone, MapPin, Send } from "lucide-react"
import { submitLead } from "@/lib/lead-submit"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError(null)
    setIsSubmitted(false)
    try {
      const result = await submitLead({
        name: formData.name,
        phone: formData.phone,
        source: "footer",
      })
      if (!result.ok) throw new Error(result.error)
      setIsSubmitted(true)
      setFormData({ name: "", phone: "" })
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Помилка відправки")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 bg-[#f8f6f3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <p className="text-amber-700 text-sm uppercase tracking-[0.3em] mb-4 font-medium">
              Контакти
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1a1612] mb-6 text-balance">
              Записатись на перегляд
            </h2>
            <p className="text-[#1a1612]/60 text-lg leading-relaxed mb-10">
              {"Залиште заявку, і ми зв'яжемося з вами, щоб організувати зручний час для перегляду будинків."}
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-10">
              <a href="tel:+380501234567" className="flex items-center gap-4 group">
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center group-hover:bg-amber-200 transition-colors">
                  <Phone className="h-5 w-5 text-amber-700" />
                </div>
                <div>
                  <p className="font-medium text-[#1a1612] mb-0.5">Телефон</p>
                  <p className="text-[#1a1612]/60 group-hover:text-amber-700 transition-colors">
                    +38 (050) 123-45-67
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-amber-700" />
                </div>
                <div>
                  <p className="font-medium text-[#1a1612] mb-0.5">Локація</p>
                  <p className="text-[#1a1612]/60">
                    7 км від Києва, Житомирська траса
                  </p>
                </div>
              </div>
            </div>


          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl">
            <h3 className="font-serif text-2xl font-medium text-[#1a1612] mb-2">
              Залишити заявку
            </h3>
            <p className="text-[#1a1612]/60 mb-8">
              {"Ми зв'яжемося з вами протягом 30 хвилин"}
            </p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#1a1612] mb-2">
                  {"Ваше ім'я"}
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Іван Іванов"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-[#f8f6f3] border-0 h-14 rounded-xl"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[#1a1612] mb-2">
                  Телефон
                </label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+38 (0__) ___-__-__"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-[#f8f6f3] border-0 h-14 rounded-xl"
                  required
                  disabled={isSubmitting}
                />
              </div>

              {submitError && (
                <p className="text-sm text-red-600">{submitError}</p>
              )}
              {isSubmitted && (
                <p className="text-sm text-green-700">
                  Дякуємо! Заявку надіслано.
                </p>
              )}

              <Button 
                type="submit" 
                size="lg" 
                className="w-full bg-[#1a1612] text-white hover:bg-[#1a1612]/90 h-14 rounded-xl text-base font-medium"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Надсилаємо..." : "Записатись на перегляд"}
                <Send className="ml-2 h-5 w-5" />
              </Button>

              <p className="text-xs text-[#1a1612]/50 text-center pt-2">
                Натискаючи кнопку, ви погоджуєтесь з{" "}
                <a href="#" className="underline hover:text-amber-700 transition-colors">
                  політикою конфіденційності
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
