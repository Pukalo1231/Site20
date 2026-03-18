"use client"

import { useState } from "react"
import Image from "next/image"
import { MapPin, Car, GraduationCap, Baby, ShoppingCart, Coffee, Waves, Bus, X, ChevronLeft, ChevronRight, Home, TreeDeciduous } from "lucide-react"
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog"

const territoryFeatures = [
  "Лише 20 будинків в одному стилі",
  "Простора ділянка у кожного дому",
  "Приватність та комфорт",
  "Підключення до міських мереж: газ та електроенергія",
  "Можливість додати басейн",
  "Зарядка для електроавтомобіля",
  "Спеціальні вікна для безпеки",
]

const stats = [
  { value: "20", label: "Будинків на території", highlighted: false },
  { value: "8", label: "Соток у кожного", highlighted: false },
  { value: "7 км", label: "До центру Києва", highlighted: false },
  { value: "40 м²", label: "Патіо у кожному домі", highlighted: true, superscript: true },
]

const infrastructureItems = [
  { icon: MapPin, distance: "7 км до Києва", description: "Швидкий доступ до столиці" },
  { icon: Car, distance: "2,2 км до Житомирської траси", description: "Зручне сполучення" },
  { icon: GraduationCap, distance: "1,4 км до державної школи", description: "Освіта поруч" },
  { icon: Baby, distance: "1,6 км до державного садочку", description: "Для найменших" },
  { icon: ShoppingCart, distance: "5,5 км до Le Silpo", description: "Преміум шопінг" },
  { icon: Coffee, distance: "5,5 км до McDonalds", description: "Швидке харчування" },
  { icon: Waves, distance: "2,8 км до озера з пляжем", description: "Відпочинок на природі" },
  { icon: Bus, distance: "1 км до зупинки", description: "Громадський транспорт" },
]

const territoryImages = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%D0%B1%D0%B5%D0%B7%20%D0%BF%D1%80%D0%BE%D1%97%D0%B7%D0%B4%D1%83-4qIiSqkjPKXDzXD8C5Y4FR6bYYsXUf.jpg",
    alt: "Генеральний план котеджного містечка NOA - вид зверху",
    title: "План території",
    icon: Home,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/9-CGv9EcU1fAgTwIgaWQLO66oh9cpENl.jpg",
    alt: "Задня тераса будинку з ділянкою та озелененням",
    title: "Задня тераса",
    icon: TreeDeciduous,
  },
]

export function Location() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index)
    setLightboxOpen(true)
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % territoryImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + territoryImages.length) % territoryImages.length)
  }

  return (
    <section id="location">
      {/* Territory Section - Dark background */}
      <div className="bg-[#1a1612] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-[#252119] rounded-3xl py-16 px-8 sm:px-12 lg:px-16">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Left side - Text content */}
              <div>
                <span className="text-amber-500 text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
                  Територія
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-6">
                  Територія та Інфраструктура
                </h3>
                <p className="text-white/70 leading-relaxed mb-8">
                  На території — лише 20 будинків, які побудовані в одному стилі та плануванні. 
                  Кожен дім має простору ділянку, а розміщення продумане так, щоб зберегти приватність і комфорт.
                </p>
                <ul className="space-y-3">
                  {territoryFeatures.map((feature) => (
                    <li key={feature} className="text-white/70 flex items-start gap-3">
                      <span className="text-amber-500 mt-1.5 text-lg">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right side - Stats cards */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className={`rounded-2xl p-6 flex flex-col items-center justify-center text-center ${
                      stat.highlighted 
                        ? "bg-amber-500 text-white" 
                        : "bg-[#f5f3ef] text-[#1a1612]"
                    }`}
                  >
                    <span className={`font-serif text-3xl sm:text-4xl font-medium ${
                      stat.highlighted ? "text-white" : "text-[#1a1612]"
                    }`}>
                      {stat.value}
                      {stat.superscript && <sup className="text-lg ml-0.5">2</sup>}
                    </span>
                    <span className={`text-sm mt-2 ${
                      stat.highlighted ? "text-white/90" : "text-[#1a1612]/70"
                    }`}>
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Territory Images - clickable cards */}
            <div className="mt-12 grid sm:grid-cols-2 gap-6">
              {territoryImages.map((image, index) => (
                <button
                  key={image.title}
                  onClick={() => openLightbox(index)}
                  className="group relative overflow-hidden rounded-2xl aspect-video cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-[#252119]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center">
                      <image.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-white font-medium">{image.title}</span>
                  </div>
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-amber-500 rounded-2xl transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-black/95 border-0">
          <div className="relative w-full h-[90vh] flex items-center justify-center">
            {/* Close button */}
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Navigation arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 z-50 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Image */}
            <div className="relative w-full h-full p-8">
              <Image
                src={territoryImages[currentImageIndex].src}
                alt={territoryImages[currentImageIndex].alt}
                fill
                className="object-contain"
              />
            </div>

            {/* Title */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
              <span className="text-white font-medium">
                {territoryImages[currentImageIndex].title}
              </span>
            </div>

            {/* Image counter */}
            <div className="absolute bottom-6 right-6 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
              <span className="text-white text-sm">
                {currentImageIndex + 1} / {territoryImages.length}
              </span>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Infrastructure Section - Light background */}
      <div className="bg-[#f9f8f6] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-amber-600 text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Локація
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1a1612] mb-4">
              Що буде завжди поряд?
            </h3>
            <p className="text-[#1a1612]/60 max-w-2xl mx-auto">
              Ідеальне розташування біля Києва з усією необхідною інфраструктурою
            </p>
          </div>

          {/* Infrastructure cards grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {infrastructureItems.map((item) => (
              <div
                key={item.distance}
                className="bg-white rounded-2xl p-6 border border-[#e5e2dc] hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-[#f5f3ef] flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-amber-600" />
                </div>
                <h4 className="font-medium text-[#1a1612] mb-1">{item.distance}</h4>
                <p className="text-sm text-[#1a1612]/60">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Map section */}
          <div className="bg-white rounded-3xl p-8 border border-[#e5e2dc]">
            <div className="text-center mb-8">
              <h4 className="font-serif text-2xl font-medium text-[#1a1612] mb-2">
                Знайдіть нас на карті
              </h4>
              <p className="text-[#1a1612]/60">
                NOA Kyiv Village — всього 7 км від центру Києва
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img 
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-GkwUCFfpyO80dJQ24IIe1qenBX3TOA.png"
                alt="Карта маршруту від NOA Kyiv Village до Києва - 7 км"
                className="w-full h-auto"
              />
            </div>
            {/* Google Maps & Waze icons */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-[#f5f3ef] shadow-sm flex items-center justify-center hover:shadow-md transition-shadow"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#EA4335"/>
                  <circle cx="12" cy="9" r="2.5" fill="white"/>
                </svg>
              </a>
              <a 
                href="https://waze.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-[#f5f3ef] shadow-sm flex items-center justify-center hover:shadow-md transition-shadow"
              >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#33CCFF"/>
                  <circle cx="9" cy="10" r="1.5" fill="#1a1612"/>
                  <circle cx="15" cy="10" r="1.5" fill="#1a1612"/>
                  <path d="M8 14c0 0 2 3 4 3s4-3 4-3" stroke="#1a1612" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
