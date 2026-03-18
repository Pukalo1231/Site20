"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Home, Shield, Zap } from "lucide-react"
import { useBookingDialog } from "@/components/booking-dialog"

export function Hero() {
  const { openDialog } = useBookingDialog()
  
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo_1_2026-03-10_22-20-37-HNN4NGgQEpV9ZVi7XVZQvLTOnIk3eB.jpg"
          alt="Сучасний будинок"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1612]/95 via-[#1a1612]/70 to-[#1a1612]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
            <span className="text-white/80 text-sm">7 км від Києва</span>
          </div>
          
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium text-white leading-[1.1] mb-8 text-balance">
            Ідеальне місце
            <span className="block text-amber-200/90">для твоєї родини</span>
          </h1>
          
          <p className="text-white/70 text-lg sm:text-xl leading-relaxed mb-10 max-w-lg">
            Готові дизайнерські будинки з ремонтом та земельною ділянкою 8 соток. Переїжджайте і насолоджуйтесь.
          </p>
          
          <Button 
              size="lg" 
              onClick={openDialog}
              className="bg-white text-[#1a1612] hover:bg-white/90 text-base px-8 h-14 rounded-full font-medium"
            >
              Записатись на перегляд
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-6 py-8 border-t border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <Home className="h-5 w-5 text-amber-300" />
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-white">20</p>
                <p className="text-white/50 text-sm">Будинків</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <Shield className="h-5 w-5 text-amber-300" />
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-white">25 м²</p>
                <p className="text-white/50 text-sm">Укриття</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <Zap className="h-5 w-5 text-amber-300" />
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-medium text-white">24/7</p>
                <p className="text-white/50 text-sm">Автономія</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-32 right-8 z-10 hidden lg:flex flex-col items-center gap-2">
        <span className="text-white/50 text-xs uppercase tracking-widest rotate-90 origin-center translate-x-6">
          Гортайте
        </span>
        <div className="w-px h-16 bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  )
}
