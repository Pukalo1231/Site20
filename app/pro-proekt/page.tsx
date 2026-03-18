"use client"

import { useState } from "react"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Shield, Zap, Home, Sun, Car, Leaf, ChevronRight } from "lucide-react"
import { submitLead } from "@/lib/lead-submit"

export default function ProProektPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: ""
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
        message: formData.message,
        source: "pro-proekt",
      })
      if (!result.ok) throw new Error(result.error)
      setIsSubmitted(true)
      setFormData({ name: "", phone: "", message: "" })
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Помилка відправки")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f6f3]">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-[#1a1612]">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/kitchen%20livingroom%201-SUs184wpxkCgh9LQspnsA1YtqRdWAz.jpg"
              alt="NOA Interior"
              fill
              className="object-cover opacity-30"
            />
          </div>
          <div className="absolute top-10 right-10 w-64 h-64 opacity-20">
            <svg viewBox="0 0 100 100" className="w-full h-full text-amber-500 fill-current">
              {[...Array(12)].map((_, i) => (
                <ellipse
                  key={i}
                  cx="50"
                  cy="20"
                  rx="8"
                  ry="25"
                  transform={`rotate(${i * 30} 50 50)`}
                />
              ))}
            </svg>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex items-center gap-2 text-sm text-white/60 mb-8">
            <a href="/" className="hover:text-white transition-colors">Головна</a>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">Про проект</span>
          </nav>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white mb-6">
            Про проект NOA
          </h1>
          <p className="text-xl text-white/70 max-w-2xl">
            Сучасні будинки з продуманою архітектурою, високою енергоефективністю та комфортом для всієї родини
          </p>
        </div>
      </section>

      {/* Our Idea Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              {/* NOA Logo Card */}
              <div className="absolute -top-6 -left-6 bg-white shadow-xl rounded-xl p-6 z-10 border border-[#1a1612]/10">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10">
                    <Image
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/30-JEPko3qLttJSwov8TLNpz5EJSJhTHq.png"
                      alt="NOA Logo"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="font-serif text-2xl font-bold text-[#1a1612]">NOA</span>
                </div>
              </div>
              
              {/* Decorative element */}
              <div className="absolute -top-10 right-0 w-40 h-40 opacity-10">
                <svg viewBox="0 0 100 100" className="w-full h-full text-amber-600 fill-current">
                  {[...Array(8)].map((_, i) => (
                    <ellipse
                      key={i}
                      cx="50"
                      cy="25"
                      rx="10"
                      ry="30"
                      transform={`rotate(${i * 45} 50 50)`}
                    />
                  ))}
                </svg>
              </div>
              
              <div className="relative mt-16 rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-qX7IeZN4g1uEsSq1SqU3QiqMff2kcv.png"
                  alt="NOA House Exterior"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
            
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-[#1a1612] mb-8">
                Наша ідея
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-[#1a1612] mb-2">
                    Сучасний дім для життя, про який всі мріють
                  </h3>
                  <p className="text-[#1a1612]/70 leading-relaxed">
                    Ми створюємо одноповерхові будинки з продуманою та якісною архітектурою, високою енергоефективністю та комфортом для всієї родини.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-[#1a1612] mb-2">
                    Архітектура, яка працює на вас
                  </h3>
                  <p className="text-[#1a1612]/70 leading-relaxed">
                    Кожен дім має П-подібну форму з внутрішнім патіо-майданчиком для затишних вечорів із родиною чи друзями. Такий формат додає приватності та дозволяє зонально розділити простір на батьківську, дитячу та гостьову частини — кожна зі своїм санвузлом і комфортом.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-[#1a1612] mb-2">
                    Максимум простору — жодних втрат
                  </h3>
                  <p className="text-[#1a1612]/70 leading-relaxed">
                    Ми не витрачаємо метри на сходи, як у двоповерхових будинках. Кожен квадратний метр використано з максимальною користю, щоб ви відчували простір і зручність у кожній кімнаті.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-[#1a1612] mb-2">
                    Технології майбутнього — вже сьогодні
                  </h3>
                  <p className="text-[#1a1612]/70 leading-relaxed">
                    Будинки обладнані зарядкою для електромобіля, мають підготовку під сонячні панелі та розташовані на просторих ділянках у 8 соток, де ви зможете облаштувати басейн, зон�� відпочинку або просторну ділянку.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Icons */}
      <section className="py-16 bg-[#f8f6f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: Home, label: "П-подібна форма" },
              { icon: Shield, label: "Власне сховище" },
              { icon: Sun, label: "Сонячні панелі" },
              { icon: Car, label: "Зарядка для EV" },
              { icon: Leaf, label: "8 соток землі" },
              { icon: Zap, label: "Енергоефективність" },
            ].map((item, index) => (
              <div 
                key={index}
                className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm"
              >
                <div className="p-3 bg-amber-100 rounded-full mb-3">
                  <item.icon className="h-6 w-6 text-amber-700" />
                </div>
                <span className="text-sm font-medium text-[#1a1612]">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Windows Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-[#1a1612] mb-4">
              Додаткові деталі будинку
            </h2>
            <div className="w-16 h-1 bg-amber-600 mx-auto"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="text-center lg:text-left">
              <h3 className="text-xl font-semibold text-[#1a1612] mb-4">
                Спеціальні вікна індивідуального замовлення з загартованим склом та бронеплівкою, профіль — REHAU 7.0 PLUS EURO 70
              </h3>
              
              <div className="space-y-6 mt-8">
                <div>
                  <h4 className="font-semibold text-[#1a1612] mb-2">
                    Зі сторони вулиці — загартоване скло
                  </h4>
                  
                  <ul className="space-y-4 text-[#1a1612]/70 text-left">
                    <li className="flex gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span><strong>Міцність:</strong> Загартоване скло в 4-5 разів міцніше за звичайне, що робить його стійким до ударів та механічних впливів.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span><strong>Безпека:</strong> У разі розбиття загартоване скло розпадається на дрібні, негострі осколки, що мінімізує ризик травм.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span><strong>Стійкість до температур:</strong> Загартоване скло добре переносить температурні перепади та менше піддається подряпинам та зносу.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="bg-[#f8f6f3] rounded-2xl p-8">
              <div className="relative aspect-square max-w-md mx-auto">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-VYU9hpibs96Hqvu0NeqgJaPNufRYvW.png"
                  alt="Порівняння звичайного та загартованого скла"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-[#f8f6f3] rounded-2xl p-8 order-2 lg:order-1">
              <div className="relative aspect-square max-w-md mx-auto">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-qzHIGsUlcniMuol3kqVBeUDjrUGccI.png"
                  alt="Профіль вікна REHAU"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
            
            <div className="order-1 lg:order-2 text-center lg:text-left">
              <h4 className="font-semibold text-[#1a1612] mb-4">
                Зі сторони будинку — скло з бронеплівкою
              </h4>
              
              <ul className="space-y-4 text-[#1a1612]/70 text-left">
                <li className="flex gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>Безпека:</strong> У разі пошкодження скла, плівка утримує уламки разом, запобігаючи травмам.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>Захист від ударної хвилі:</strong> Бронеплівка захищає від розльоту скла при вибухових хвилях, що робить її додатково захищеним засобом.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span><strong>Захист від УФ-променів:</strong> Захист від злому: Бронеплівка робить скло більш стійким до ударів, ускладнюючи проникнення зловмисників.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Shelter Section */}
      <section className="py-20 bg-[#f8f6f3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h2 className="font-serif text-3xl md:text-4xl text-[#1a1612] mb-8">
                Власне сховище
              </h2>
              
              <ul className="space-y-6 text-[#1a1612]/70 text-left">
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold text-xl">•</span>
                  <span className="text-lg">В кожному домі власне сховище — 25 кв</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold text-xl">•</span>
                  <span className="text-lg">Стіни виготовлені з блоку, проармовані та залиті бетоном М250.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold text-xl">•</span>
                  <span className="text-lg">Можна зберігати необхідні речі, консервацію, або навіть спускатись при обстрілах</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-amber-600 font-bold text-xl">•</span>
                  <span className="text-lg">Сховище додатково обладнаємо ліфтом — підйомником, для зручного використання з габаритними речами</span>
                </li>
              </ul>
            </div>
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ONbbwQx9qGvB6mEFdHgOuxlWNLwj6U.png"
                alt="Будівництво сховища"
                width={600}
                height={450}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-[#1a1612] mb-4">
              Записатись на перегляд
            </h2>
            <p className="text-[#1a1612]/70">
              {"Залиште свої контактні дані і ми зв'яжемося з вами"}
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#1a1612] mb-2">
                {"Ім'я"}
              </label>
              <Input
                id="name"
                placeholder="Ім'я"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-[#f8f6f3] border-[#1a1612]/10 focus:border-amber-600 focus:ring-amber-600"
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
                placeholder="телефон"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-[#f8f6f3] border-[#1a1612]/10 focus:border-amber-600 focus:ring-amber-600"
                disabled={isSubmitting}
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[#1a1612] mb-2">
                Повідомлення
              </label>
              <Textarea
                id="message"
                placeholder="Повідомлення"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="bg-[#f8f6f3] border-[#1a1612]/10 focus:border-amber-600 focus:ring-amber-600 resize-y"
                disabled={isSubmitting}
              />
            </div>

            {submitError && (
              <p className="text-sm text-red-600">{submitError}</p>
            )}
            {isSubmitted && (
              <p className="text-sm text-green-700">Дякуємо! Заявку збережено.</p>
            )}
            
            <Button 
              type="submit"
              className="w-full bg-[#1a1612] hover:bg-[#1a1612]/90 text-white py-6 rounded-xl text-lg"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Надсилаємо..." : "Надіслати"}
            </Button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  )
}
