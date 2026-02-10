"use client"

import {
  Cpu,
  Music,
  Palette,
  BookOpen,
  Trophy,
  UtensilsCrossed,
  Printer,
  Users,
  ShieldCheck,
  Globe,
  Heart,
  Building2,
  Megaphone,
} from "lucide-react"

const categories = [
  { name: "Technical", icon: Cpu, color: "text-cyan-400" },
  { name: "Cultural", icon: Music, color: "text-pink-400" },
  { name: "Fine Arts", icon: Palette, color: "text-amber-400" },
  { name: "Literary", icon: BookOpen, color: "text-emerald-400" },
  { name: "Sports", icon: Trophy, color: "text-orange-400" },
  { name: "Hotel Management", icon: UtensilsCrossed, color: "text-rose-400" },
  { name: "Designing & Printing", icon: Printer, color: "text-sky-400" },
  { name: "Reception Committee", icon: Users, color: "text-violet-400" },
  { name: "Discipline & Transport", icon: ShieldCheck, color: "text-lime-400" },
  { name: "Website", icon: Globe, color: "text-teal-400" },
  { name: "Hospitality", icon: Heart, color: "text-fuchsia-400" },
  { name: "Infra & Logistics", icon: Building2, color: "text-blue-400" },
  { name: "Sponsorship & Food", icon: Megaphone, color: "text-yellow-400" },
]

export function Categories() {
  return (
    <section id="categories" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            What Awaits You
          </p>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Event Categories
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
            From tech battles to cultural performances, find your stage across 13 diverse categories.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => {
            const Icon = cat.icon
            return (
              <div
                key={cat.name}
                className="group glass flex flex-col items-center gap-3 rounded-xl p-6 text-center transition-all hover:border-primary/30 hover:glow-cyan cursor-pointer"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/50 transition-colors group-hover:bg-primary/10">
                  <Icon className={`h-6 w-6 ${cat.color} transition-transform group-hover:scale-110`} />
                </div>
                <span className="text-sm font-medium text-foreground">{cat.name}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
