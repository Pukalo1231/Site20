import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-[#1a1612] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/30-JEPko3qLttJSwov8TLNpz5EJSJhTHq.png"
                  alt="NOA Logo"
                  fill
                  className="object-contain brightness-0 invert"
                />
              </div>
              <span className="font-serif text-3xl font-bold tracking-wide">
                NOA
              </span>
            </Link>
            <p className="text-white/60 max-w-md leading-relaxed mb-8">
              Ми створюємо не просто будинки — ми створили місце, де хочеться жити. 
              Готові дизайнерські будинки з ремонтом та земельною ділянкою 8 соток.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Telegram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Viber"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.398.002C9.473.028 5.331.344 3.014 2.467 1.294 4.188.636 6.71.506 9.833c-.13 3.123-.286 8.985 5.508 10.607v2.43s-.037.982.61 1.183c.783.242 1.243-.504 1.993-1.31.41-.44.975-1.086 1.402-1.58 3.859.325 6.827-.418 7.166-.528.781-.255 5.2-.82 5.921-6.69.743-6.052-.362-9.876-2.382-11.593l-.003-.003c-.655-.603-3.299-2.236-9.064-2.332 0 0-.438-.014-1.26-.015zm.127 1.934c.754 0 6.378.162 8.095 2.333 1.526 1.71 1.458 4.876 1.305 7.745-.153 2.87-2.38 4.447-5.206 4.89-.383.059-2.862.758-6.097.507 0 0-2.415 2.912-3.168 3.667-.118.119-.257.166-.351.14-.13-.037-.166-.19-.164-.42l.027-3.972C2.73 17.022 2.4 12.37 2.5 9.936c.097-2.434.579-4.37 1.842-5.634C5.768 2.877 8.564 2.1 11.525 1.936z"/>
                  <path d="M11.908 4.89c-.233-.018-.242.336-.01.354 1.847.14 3.34.733 4.376 1.77 1.037 1.035 1.631 2.529 1.77 4.375.019.232.373.224.355-.01-.15-1.96-.79-3.58-1.909-4.698-1.117-1.118-2.738-1.76-4.582-1.79zm.052 1.468c-.223-.04-.286.312-.064.36 1.333.282 2.254 1.2 2.537 2.536.048.222.4.158.36-.064-.32-1.51-1.37-2.56-2.833-2.832zm.09 1.47c-.209-.067-.327.259-.128.353.585.278.865.558 1.143 1.143.093.2.42.08.353-.127-.322-.68-.687-1.048-1.367-1.37zm-3.06-.031c-.174.018-.27.084-.282.106-.09.163-.3.323-.38.411l-.046.051c-.229.264-.236.541-.02.817.483.687.983 1.353 1.536 1.974.634.712 1.343 1.36 2.125 1.947l.075.054c.268.185.545.19.8-.065a.943.943 0 01.046-.042c.255-.227.486-.432.588-.563.192-.247.156-.612-.09-.866-.408-.42-.847-.813-1.305-1.184a.575.575 0 00-.736.01l-.461.41a.253.253 0 01-.296.038l-.046-.023a10.26 10.26 0 01-1.19-.78 10.25 10.25 0 01-.78-1.19l-.023-.046a.253.253 0 01.038-.296l.41-.461a.575.575 0 00.01-.736c-.37-.458-.764-.897-1.184-1.305a.494.494 0 00-.29-.262z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-medium text-white mb-6">Навігація</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#projects" className="text-white/60 hover:text-white transition-colors">
                Будинки
              </Link>
              <Link href="#interiors" className="text-white/60 hover:text-white transition-colors">
                {"Інтер'єри"}
              </Link>
              <Link href="#about" className="text-white/60 hover:text-white transition-colors">
                Переваги
              </Link>
              <Link href="#location" className="text-white/60 hover:text-white transition-colors">
                Локація
              </Link>
              <Link href="#contact" className="text-white/60 hover:text-white transition-colors">
                Контакти
              </Link>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-medium text-white mb-6">Інформація</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#" className="text-white/60 hover:text-white transition-colors">
                Політика конфіденційності
              </Link>
              <Link href="#" className="text-white/60 hover:text-white transition-colors">
                Умови використання
              </Link>
              <Link href="#" className="text-white/60 hover:text-white transition-colors">
                Реквізити компанії
              </Link>
            </nav>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              2026 NOA. Усі права захищені.
            </p>
            <p className="text-white/40 text-sm">
              Розробка сайту — v0.dev
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
