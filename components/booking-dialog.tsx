"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, CheckCircle } from "lucide-react"
import { submitLead } from "@/lib/lead-submit"

interface BookingDialogContextType {
  isOpen: boolean
  openDialog: () => void
  closeDialog: () => void
}

const BookingDialogContext = createContext<BookingDialogContextType | undefined>(undefined)

export function useBookingDialog() {
  const context = useContext(BookingDialogContext)
  if (!context) {
    throw new Error("useBookingDialog must be used within a BookingDialogProvider")
  }
  return context
}

export function BookingDialogProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({ name: "", phone: "" })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const openDialog = () => {
    setIsOpen(true)
    setIsSubmitted(false)
    setSubmitError(null)
  }
  
  const closeDialog = () => {
    setIsOpen(false)
    setFormData({ name: "", phone: "" })
    setIsSubmitted(false)
    setIsSubmitting(false)
    setSubmitError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError(null)
    try {
      const result = await submitLead({
        name: formData.name,
        phone: formData.phone,
        source: "popup",
      })
      if (!result.ok) throw new Error(result.error)
      setIsSubmitted(true)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Помилка відправки")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <BookingDialogContext.Provider value={{ isOpen, openDialog, closeDialog }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md bg-white p-0 overflow-hidden">
          {!isSubmitted ? (
            <>
              <div className="bg-[#1a1612] px-6 py-8 text-center">
                <DialogHeader>
                  <DialogTitle className="font-serif text-2xl sm:text-3xl font-medium text-white mb-2">
                    Записатись на перегляд
                  </DialogTitle>
                  <DialogDescription className="text-white/70 text-base">
                    {"Залиште свої контакти, і ми зв'яжемося з вами для призначення зручного часу"}
                  </DialogDescription>
                </DialogHeader>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                <div>
                  <label htmlFor="booking-name" className="block text-sm font-medium text-[#1a1612] mb-2">
                    {"Ваше ім'я"}
                  </label>
                  <Input
                    id="booking-name"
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
                  <label htmlFor="booking-phone" className="block text-sm font-medium text-[#1a1612] mb-2">
                    Телефон
                  </label>
                  <Input
                    id="booking-phone"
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
                  <p className="text-sm text-red-600">
                    {submitError}
                  </p>
                )}

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-amber-500 text-white hover:bg-amber-600 h-14 rounded-xl text-base font-medium"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Надсилаємо..." : "Надіслати заявку"}
                  <Send className="ml-2 h-5 w-5" />
                </Button>

                <p className="text-xs text-[#1a1612]/50 text-center">
                  Натискаючи кнопку, ви погоджуєтесь з{" "}
                  <a href="#" className="underline hover:text-amber-700 transition-colors">
                    політикою конфіденційності
                  </a>
                </p>
              </form>
            </>
          ) : (
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <DialogHeader>
                <DialogTitle className="font-serif text-2xl font-medium text-[#1a1612] mb-2">
                  Дякуємо за заявку!
                </DialogTitle>
                <DialogDescription className="text-[#1a1612]/60 text-base">
                  {"Наш менеджер зв'яжеться з вами протягом 30 хвилин для уточнення деталей."}
                </DialogDescription>
              </DialogHeader>
              <Button 
                onClick={closeDialog}
                className="mt-6 bg-[#1a1612] text-white hover:bg-[#1a1612]/90 h-12 px-8 rounded-xl"
              >
                Закрити
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </BookingDialogContext.Provider>
  )
}
