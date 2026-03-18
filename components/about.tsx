import { Zap, Home, Coffee, Leaf, Shield, Grid3X3, Paintbrush, TreeDeciduous } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Автономія 24/7",
    description: "Власна свердловина, септик, заведено світло та газ",
  },
  {
    icon: Home,
    title: "Одноповерховий формат",
    description: "Формат, який підходить усім — від дітей до літніх батьків",
  },
  {
    icon: Coffee,
    title: "Тераса-патіо",
    description: "У кожному будинку — патіо, де ранок починається з кави",
  },
  {
    icon: Leaf,
    title: "Енергозберігаюча технологія",
    description: "Витрачай на комунальні послуги мінімум",
  },
  {
    icon: Shield,
    title: "Укриття 25 кв.м.",
    description: "Бомбосховище всередині будинку — це спокій у будь-яку хвилину",
  },
  {
    icon: Grid3X3,
    title: "Продумане планування",
    description: "Обирайте серед двох варіантів — 116 або 136 м²",
  },
  {
    icon: Paintbrush,
    title: "Дизайнерський ремонт",
    description: "Ідеально продумане планування та меблі",
  },
  {
    icon: TreeDeciduous,
    title: "Земельна ділянка 8 соток",
    description: "Простір для саду, дитячого майданчика або басейну",
  },
]

export function About() {
  return (
    <section id="about" className="py-24 bg-[#f8f6f3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-amber-700 text-sm uppercase tracking-[0.3em] mb-4 font-medium">
            Переваги
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#1a1612] mb-6 text-balance">
            Чому саме ми?
          </h2>
          <p className="text-[#1a1612]/60 max-w-2xl mx-auto leading-relaxed">
            Ми створюємо не просто будинки — ми створили місце, де хочеться жити
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div 
              key={feature.title} 
              className="bg-white p-6 rounded-2xl hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center mb-5 group-hover:bg-amber-200 transition-colors">
                <feature.icon className="h-6 w-6 text-amber-700" />
              </div>
              <h3 className="font-medium text-[#1a1612] mb-2 text-lg">
                {feature.title}
              </h3>
              <p className="text-sm text-[#1a1612]/60 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
