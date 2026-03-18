"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useBookingDialog } from "@/components/booking-dialog"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { openDialog } = useBookingDialog()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled 
        ? "bg-white/95 backdrop-blur-md shadow-sm" 
        : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-10 h-10">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/30-JEPko3qLttJSwov8TLNpz5EJSJhTHq.png"
                alt="NOA Logo"
                fill
                className={cn(
                  "object-contain transition-all",
                  isScrolled ? "brightness-0" : "brightness-0 invert"
                )}
              />
            </div>
            <span className={cn(
              "font-serif text-2xl font-bold tracking-wide transition-colors",
              isScrolled ? "text-[#1a1612]" : "text-white"
            )}>
              NOA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              className={cn(
                "text-sm font-medium transition-colors",
                isScrolled 
                  ? "text-[#1a1612]/70 hover:text-[#1a1612]" 
                  : "text-white/80 hover:text-white"
              )}
            >
              Головна
            </Link>
            <Link 
              href="/pro-proekt" 
              className={cn(
                "text-sm font-medium transition-colors",
                isScrolled 
                  ? "text-[#1a1612]/70 hover:text-[#1a1612]" 
                  : "text-white/80 hover:text-white"
              )}
            >
              Про проект
            </Link>
            <Link 
              href="/#contact" 
              className={cn(
                "text-sm font-medium transition-colors",
                isScrolled 
                  ? "text-[#1a1612]/70 hover:text-[#1a1612]" 
                  : "text-white/80 hover:text-white"
              )}
            >
              Контакти
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="tel:+380501234567" 
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors",
                isScrolled 
                  ? "text-[#1a1612]/70 hover:text-[#1a1612]" 
                  : "text-white/80 hover:text-white"
              )}
            >
              <Phone className="h-4 w-4" />
              +38 (050) 123-45-67
            </a>
            <Button 
              onClick={openDialog}
              className={cn(
                "rounded-full px-6 transition-all",
                isScrolled 
                  ? "bg-[#1a1612] text-white hover:bg-[#1a1612]/90" 
                  : "bg-white text-[#1a1612] hover:bg-white/90"
              )}
            >
              Записатись
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className={cn("h-6 w-6", isScrolled ? "text-[#1a1612]" : "text-white")} />
            ) : (
              <Menu className={cn("h-6 w-6", isScrolled ? "text-[#1a1612]" : "text-white")} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <nav className="flex flex-col px-4 py-6 gap-4">
            <Link 
              href="/" 
              className="text-base font-medium text-[#1a1612] py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Головна
            </Link>
            <Link 
              href="/pro-proekt" 
              className="text-base font-medium text-[#1a1612] py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Про проект
            </Link>
            <Link 
              href="/#contact" 
              className="text-base font-medium text-[#1a1612] py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Контакти
            </Link>
            <a 
              href="tel:+380501234567" 
              className="flex items-center gap-2 text-base font-medium text-[#1a1612]/70 py-2"
            >
              <Phone className="h-4 w-4" />
              +38 (050) 123-45-67
            </a>
            <Button 
              onClick={() => {
                setIsMenuOpen(false)
                openDialog()
              }}
              className="mt-4 bg-[#1a1612] text-white hover:bg-[#1a1612]/90 rounded-full"
            >
              Записатись на перегляд
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
