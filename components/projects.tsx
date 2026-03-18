"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Bed, Bath, Maximize, Shield, TreeDeciduous, X, ChevronLeft, ChevronRight, Pause, Play, ChevronDown, LayoutGrid } from "lucide-react"
import { useState, useEffect, useRef, useCallback } from "react"
import { useBookingDialog } from "@/components/booking-dialog"

const projects = [
  {
    id: 1,
    title: "Villa A",
    subtitle: "Компактна елегантність",
    description: "Дім 116 м² жилої площі, +25 м² бункер для вашої безпеки, +40 м² патіо. Розташований на 8-ми сотках землі.",
    area: "116 м²",
    bunker: "25 м²",
    patio: "40 м²",
    land: "8 соток",
    bedrooms: 3,
    bathrooms: 2,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_2_2026-03-10_22-20-37-4WcyqLm5Wxd9U18yEudbPp3IbjrvFY.jpg",
    status: "У продажу",
    floorPlans: [
      {
        id: 1,
        title: "3D вигляд",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-kcQ9eH8BH8wQXQ2iamg7RYQAHMs7sS.png",
      },
      {
        id: 2,
        title: "Планування з розмірами",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0qONG3O4HVZ8AFzf0uDdIZ5Pu8PHJ7.png",
      },
    ],
  },
  {
    id: 2,
    title: "Villa A+",
    subtitle: "Простір для великої родини",
    description: "Дім 136 м² жилої площі, +25 м² бункер для вашої безпеки, +40 м² патіо.",
    area: "136 м²",
    bunker: "25 м²",
    patio: "40 м²",
    land: "8 соток",
    bedrooms: 4,
    bathrooms: 2,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_3_2026-03-10_22-20-37-7aiUqPcc3944oI6fsjHe0n5Uqdkoct.jpg",
    status: "У продажу",
    floorPlans: [
      {
        id: 1,
        title: "3D вигляд",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-gcr4IEKKXcEz4ZzemqVkYaSJUARrSL.png",
      },
      {
        id: 2,
        title: "Планування з розмірами",
        image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-9fPZaosMZj83EmKeMhrIjGBw68iXSF.png",
      },
    ],
  },
]

function FloorPlanCarousel({ 
  floorPlans, 
  onImageClick,
  isExpanded,
  onToggle
}: { 
  floorPlans: { id: number; title: string; image: string }[]
  onImageClick: (index: number) => void 
  isExpanded: boolean
  onToggle: () => void
}) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % floorPlans.length)
  }, [floorPlans.length])

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + floorPlans.length) % floorPlans.length)
  }, [floorPlans.length])

  useEffect(() => {
    if (isAutoPlaying && isExpanded) {
      intervalRef.current = setInterval(goToNext, 4000)
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isAutoPlaying, isExpanded, goToNext])

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying)
  }

  return (
    <div className="mb-6">
      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-5 py-4 bg-white rounded-xl hover:bg-amber-50 transition-colors group border border-[#1a1612]/10"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-100 rounded-lg">
            <LayoutGrid className="h-5 w-5 text-amber-700" />
          </div>
          <span className="font-medium text-[#1a1612]">Планування</span>
        </div>
        <ChevronDown 
          className={`h-5 w-5 text-[#1a1612]/60 transition-transform duration-300 ${
            isExpanded ? "rotate-180" : ""
          }`} 
        />
      </button>

      {/* Expandable Content */}
      <div 
        ref={contentRef}
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isExpanded ? "mt-4 opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{
          maxHeight: isExpanded ? contentRef.current?.scrollHeight ? `${contentRef.current.scrollHeight + 100}px` : "1000px" : "0px"
        }}
      >
        <div className="relative bg-white rounded-xl overflow-hidden border border-[#1a1612]/10">
          <div className="relative aspect-[4/3] overflow-hidden">
            {floorPlans.map((plan, index) => (
              <div
                key={plan.id}
                className={`absolute inset-0 transition-opacity duration-500 cursor-pointer ${
                  index === currentIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => onImageClick(index)}
              >
                <Image
                  src={plan.image}
                  alt={plan.title}
                  fill
                  className="object-contain p-4 hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
            
            {/* Navigation Arrows */}
            <button
              onClick={(e) => { e.stopPropagation(); goToPrev() }}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#1a1612]/70 hover:bg-[#1a1612] text-white p-2 rounded-full transition-colors z-10"
              aria-label="Попереднє зображення"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goToNext() }}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#1a1612]/70 hover:bg-[#1a1612] text-white p-2 rounded-full transition-colors z-10"
              aria-label="Наступне зображення"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Auto-play toggle */}
            <button
              onClick={(e) => { e.stopPropagation(); toggleAutoPlay() }}
              className="absolute top-3 right-3 bg-[#1a1612]/70 hover:bg-[#1a1612] text-white p-2 rounded-full transition-colors z-10"
              aria-label={isAutoPlaying ? "Зупинити авто-прокрутку" : "Запустити авто-прокрутку"}
            >
              {isAutoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </button>
          </div>

          {/* Indicators */}
          <div className="flex items-center justify-center gap-2 py-3 bg-[#f8f6f3]">
            {floorPlans.map((plan, index) => (
              <button
                key={plan.id}
                onClick={() => setCurrentIndex(index)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm transition-all ${
                  index === currentIndex
                    ? "bg-amber-600 text-white"
                    : "bg-white text-[#1a1612]/70 hover:bg-amber-100"
                }`}
              >
                {plan.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Lightbox({ 
  images, 
  currentIndex, 
  onClose, 
  onPrev, 
  onNext 
}: { 
  images: { id: number; title: string; image: string }[]
  currentIndex: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowLeft") onPrev()
      if (e.key === "ArrowRight") onNext()
    }
    document.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = ""
    }
  }, [onClose, onPrev, onNext])

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
        aria-label="Закрити"
      >
        <X className="h-6 w-6" />
      </button>

      {/* Navigation */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev() }}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        aria-label="Попереднє"
      >
        <ChevronLeft className="h-8 w-8" />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNext() }}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        aria-label="Наступне"
      >
        <ChevronRight className="h-8 w-8" />
      </button>

      {/* Image */}
      <div 
        className="relative w-full h-full max-w-6xl max-h-[85vh] mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={images[currentIndex].image}
          alt={images[currentIndex].title}
          fill
          className="object-contain"
        />
      </div>

      {/* Title and counter */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
        <p className="text-white font-medium mb-1">{images[currentIndex].title}</p>
        <p className="text-white/60 text-sm">{currentIndex + 1} / {images.length}</p>
      </div>
    </div>
  )
}

export function Projects() {
  const { openDialog } = useBookingDialog()
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxImages, setLightboxImages] = useState<{ id: number; title: string; image: string }[]>([])
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [expandedFloorPlans, setExpandedFloorPlans] = useState<Record<number, boolean>>({})

  const toggleFloorPlan = (projectId: number) => {
    setExpandedFloorPlans(prev => ({
      ...prev,
      [projectId]: !prev[projectId]
    }))
  }

  const openLightbox = (images: { id: number; title: string; image: string }[], index: number) => {
    setLightboxImages(images)
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
  }

  const goToPrevLightbox = () => {
    setLightboxIndex((prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length)
  }

  const goToNextLightbox = () => {
    setLightboxIndex((prev) => (prev + 1) % lightboxImages.length)
  }

  return (
    <>
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <p className="text-amber-700 text-sm uppercase tracking-[0.3em] mb-4 font-medium">
              Обирайте свій формат
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1a1612] mb-6 text-balance">
              Обирайте свій формат для нового життя
            </h2>
            <p className="text-[#1a1612]/60 max-w-2xl mx-auto leading-relaxed">
              Два варіанти планування, створені для різних потреб — від молодої сім'ї до великої родини з батьками
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div 
                key={project.id} 
                className="group relative bg-[#f8f6f3] rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1612]/70 via-transparent to-transparent" />
                  
                  {/* Status Badge */}
                  <div className="absolute top-6 left-6">
                    <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-emerald-500/90 text-white">
                      {project.status}
                    </span>
                  </div>

                  {/* Title on Image */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="font-serif text-3xl sm:text-4xl font-medium text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-white/80 text-lg">{project.subtitle}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <p className="text-[#1a1612]/70 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  
                  {/* Features Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white rounded-xl p-4 text-center">
                      <Maximize className="h-5 w-5 text-amber-600 mx-auto mb-2" />
                      <p className="font-medium text-[#1a1612]">{project.area}</p>
                      <p className="text-xs text-[#1a1612]/50">Житлова площа</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 text-center">
                      <Shield className="h-5 w-5 text-amber-600 mx-auto mb-2" />
                      <p className="font-medium text-[#1a1612]">{project.bunker}</p>
                      <p className="text-xs text-[#1a1612]/50">Укриття</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 text-center">
                      <TreeDeciduous className="h-5 w-5 text-amber-600 mx-auto mb-2" />
                      <p className="font-medium text-[#1a1612]">{project.patio}</p>
                      <p className="text-xs text-[#1a1612]/50">Патіо</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 text-center">
                      <div className="flex justify-center gap-1 mb-2">
                        <Bed className="h-5 w-5 text-amber-600" />
                        <Bath className="h-5 w-5 text-amber-600" />
                      </div>
                      <p className="font-medium text-[#1a1612]">{project.bedrooms}/{project.bathrooms}</p>
                      <p className="text-xs text-[#1a1612]/50">Спальня/Душова</p>
                    </div>
                  </div>

                  {/* Floor Plans Carousel */}
                  <FloorPlanCarousel 
                    floorPlans={project.floorPlans}
                    onImageClick={(index) => openLightbox(project.floorPlans, index)}
                    isExpanded={expandedFloorPlans[project.id] || false}
                    onToggle={() => toggleFloorPlan(project.id)}
                  />

                  <Button 
                    size="lg"
                    onClick={openDialog}
                    className="w-full bg-[#1a1612] text-white hover:bg-[#1a1612]/90 rounded-full h-14"
                  >
                    Записатись на перегляд
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <Lightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={goToPrevLightbox}
          onNext={goToNextLightbox}
        />
      )}
    </>
  )
}
