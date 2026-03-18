"use client"

import { useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const categories = [
  { id: "all", label: "Усі" },
  { id: "bedroom", label: "Спальня" },
  { id: "bathroom", label: "Душова" },
  { id: "office", label: "Кабінет" },
  { id: "dressing", label: "Гардеробна" },
  { id: "hall", label: "Прихожа" },
]

const interiors = [
  {
    id: 1,
    category: "bedroom",
    title: "Головна спальня",
    description: "Дерев'яні панелі та мармуровий акцент",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bedroom1%204-6cMNVQI8L0ywNE4ux29sM4YzKfVrjB.jpg",
  },
  {
    id: 2,
    category: "bedroom",
    title: "Спальня з ТВ-зоною",
    description: "Вбудовані меблі та декоративне освітлення",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bedroom1%202-LdKkPvx8EzCz7nOxQDN3EqHN2Wk55K.jpg",
  },
  {
    id: 3,
    category: "bedroom",
    title: "Гардеробна зона",
    description: "Туалетний столик з підсвіткою",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bedroom1%203-2VyMJL7Kj08Jp5fQ4zdSIGXSiAYAy8.jpg",
  },
  {
    id: 4,
    category: "bedroom",
    title: "Гостьова спальня",
    description: "Мінімалістичний дизайн з робочою зоною",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bedroom2%201-YdeDs4zVQutRmNKqR7VYtLCRoQHvr0.jpg",
  },
  {
    id: 5,
    category: "bedroom",
    title: "Спальня з краєвидом",
    description: "Панорамні вікна та ТВ-зона",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bedroom2%202-TyYUTG2iTgpxkX4FqwIGgTgtOjlqpl.jpg",
  },
  {
    id: 6,
    category: "bedroom",
    title: "Спальня з мармуром",
    description: "Дерев'яні панелі та підвісні світильники",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bedroom2%203-oVMJLxagA25ctAUn6v8Avk0gCyVFDV.jpg",
  },
  {
    id: 7,
    category: "bedroom",
    title: "Кутове вікно",
    description: "Максимум природного світла",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bedroom2%204-Q8Ba78PaxJk0peP8SDeeTPBVD7RS9x.jpg",
  },
  {
    id: 8,
    category: "bathroom",
    title: "Головна ванна",
    description: "Натуральний камінь та велике дзеркало",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bathroom1%201-BvMhnt0C5keVv47d479TCKwcUdrbpB.jpg",
  },
  {
    id: 9,
    category: "bathroom",
    title: "Ванна з умивальником",
    description: "Двойна раковина та підсвітка",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bathroom1%203-gPoqpXg0TIyDgtpfDtp7m9pSpMrWVC.jpg",
  },
  {
    id: 10,
    category: "bathroom",
    title: "Ванна з купеллю",
    description: "Мармурова плитка та скляна штора",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bathroom1%204-2YefIunzfKrCrUuKjQIPR01uU4EDuU.jpg",
  },
  {
    id: 11,
    category: "bathroom",
    title: "SPA-ванна",
    description: "Рушникосушка та преміум-оздоблення",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bathroom2%201-8XAVO9VYgDBOl7v60w1CPuZXccfqaG.jpg",
  },
  {
    id: 12,
    category: "bathroom",
    title: "Душова кабіна",
    description: "Walk-in душ зі скляною перегородкою",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bathroom2%202-Oalf9pS7ydPv2WtVlPEZIa64zlhK7I.jpg",
  },
  {
    id: 13,
    category: "bathroom",
    title: "Ванна кімната",
    description: "Теплі відтінки та дощовий душ",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bathroom2%203-kZdykvZXQbltGo3YMkAQOGvmc6CkJT.jpg",
  },
  {
    id: 14,
    category: "bathroom",
    title: "Гостьова ванна",
    description: "Компактний дизайн з рушникосушкою",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bathroom2%204-hcFYFP0Xr60HHBNzQTNXdHYcp7vrMv.jpg",
  },
  {
    id: 15,
    category: "office",
    title: "Домашній кабінет",
    description: "Робоча зона з дизайнерськими полицями",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/home%20office%201-d5CvkL0BVxU0LOPV6y1j0JbEPPaEb1.jpg",
  },
  {
    id: 16,
    category: "office",
    title: "Зона відпочинку",
    description: "Комфортний диван біля вікна",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/home%20office%202-sfKlyxd0paq1hBFf5jCNzuk3tMxED2.jpg",
  },
  {
    id: 17,
    category: "dressing",
    title: "Гардеробна",
    description: "Вбудовані шафи та пральна зона",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dressing%20room%201-zGN0Kso7jK4ZgB4gxUqBOqi3x7FAFI.jpg",
  },
  {
    id: 18,
    category: "dressing",
    title: "Пральна зона",
    description: "Вертикальне розташування техніки",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dressing%20room%202-qyesmJCVva0o2FhC8WSfwfaMd4x4LJ.jpg",
  },
  {
    id: 19,
    category: "hall",
    title: "Прихожа",
    description: "Дзеркало з підсвіткою та пуф",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hall%201-zUlk1jXiT82p0PO9DCxMHFNWiXmROK.jpg",
  },
  {
    id: 20,
    category: "hall",
    title: "Вхідна зона",
    description: "Мармурова підлога та шафи",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hall%202-JSRJ5biUiruYKfC8GaTIdtjGGWuteZ.jpg",
  },
]

export function Interiors() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const filteredInteriors = activeCategory === "all" 
    ? interiors 
    : interiors.filter(item => item.category === activeCategory)

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
  }

  const goToPrevious = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? filteredInteriors.length - 1 : prev - 1
    )
  }

  const goToNext = () => {
    setCurrentImageIndex((prev) => 
      prev === filteredInteriors.length - 1 ? 0 : prev + 1
    )
  }

  return (
    <section id="interiors" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-primary text-sm uppercase tracking-[0.3em] mb-4">
            {"Інтер'єри"}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6 text-balance">
            Продумані простори
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Кожна кімната спроектована з увагою до деталей: натуральні матеріали, 
            продумане освітлення та функціональні рішення для комфортного життя
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-card text-muted-foreground hover:bg-card/80 hover:text-foreground"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredInteriors.map((item, index) => (
            <div 
              key={item.id}
              onClick={() => openLightbox(index)}
              className={cn(
                "group relative overflow-hidden rounded-xl cursor-pointer",
                index === 0 || index === 5 ? "sm:col-span-2 sm:row-span-2" : ""
              )}
            >
              <div className={cn(
                "relative w-full bg-muted",
                index === 0 || index === 5 ? "aspect-square" : "aspect-[4/3]"
              )}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="text-secondary/80 text-xs uppercase tracking-wider mb-1">
                    {item.category === "bedroom" ? "Спальня" : item.category === "bathroom" ? "Душова" : item.category === "office" ? "Кабінет" : item.category === "dressing" ? "Гардеробна" : "Прихожа"}
                  </p>
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-secondary mb-1">
                    {item.title}
                  </h3>
                  <p className="text-secondary/70 text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-border">
          <div className="text-center">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-2">100%</p>
            <p className="text-muted-foreground text-sm">Натуральні матеріали</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-2">Smart</p>
            <p className="text-muted-foreground text-sm">Розумний дім</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-2">LED</p>
            <p className="text-muted-foreground text-sm">Дизайнерське світло</p>
          </div>
          <div className="text-center">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-foreground mb-2">Premium</p>
            <p className="text-muted-foreground text-sm">Сантехніка і фурнітура</p>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="h-6 w-6 text-white" />
          </button>
          
          <button
            onClick={goToPrevious}
            className="absolute left-4 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="h-8 w-8 text-white" />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-4 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="h-8 w-8 text-white" />
          </button>

          <div className="relative w-full h-full max-w-6xl max-h-[90vh] mx-4">
            <Image
              src={filteredInteriors[currentImageIndex].image}
              alt={filteredInteriors[currentImageIndex].title}
              fill
              className="object-contain"
            />
            <div className="absolute bottom-4 left-0 right-0 text-center">
              <h3 className="font-serif text-xl text-white mb-1">
                {filteredInteriors[currentImageIndex].title}
              </h3>
              <p className="text-white/70 text-sm">
                {filteredInteriors[currentImageIndex].description}
              </p>
              <p className="text-white/50 text-xs mt-2">
                {currentImageIndex + 1} / {filteredInteriors.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
