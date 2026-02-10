"use client"

import { useState } from "react"
import { Calendar, MapPin, Clock } from "lucide-react"

const allEvents = [
  { name: "Code Wars", category: "Technical", day: 1, time: "10:00 AM", venue: "CS Lab 1" },
  { name: "Hackathon", category: "Technical", day: 1, time: "11:00 AM", venue: "Main Auditorium" },
  { name: "Robotics Challenge", category: "Technical", day: 2, time: "9:00 AM", venue: "Workshop Hall" },
  { name: "Classical Dance", category: "Cultural", day: 1, time: "2:00 PM", venue: "Open Stage" },
  { name: "Battle of Bands", category: "Cultural", day: 2, time: "6:00 PM", venue: "Main Stage" },
  { name: "Street Play", category: "Cultural", day: 3, time: "11:00 AM", venue: "Open Stage" },
  { name: "Painting Competition", category: "Fine Arts", day: 1, time: "10:00 AM", venue: "Art Gallery" },
  { name: "Debate", category: "Literary", day: 2, time: "10:00 AM", venue: "Seminar Hall" },
  { name: "Poetry Slam", category: "Literary", day: 3, time: "2:00 PM", venue: "Seminar Hall" },
  { name: "Cricket Tournament", category: "Sports", day: 1, time: "8:00 AM", venue: "Sports Ground" },
  { name: "Basketball", category: "Sports", day: 2, time: "3:00 PM", venue: "Indoor Court" },
  { name: "Fashion Show", category: "Cultural", day: 3, time: "7:00 PM", venue: "Main Stage" },
]

const categoryFilters = ["All", "Technical", "Cultural", "Fine Arts", "Literary", "Sports"]
const dayFilters = [
  { label: "All Days", value: 0 },
  { label: "Day 1", value: 1 },
  { label: "Day 2", value: 2 },
  { label: "Day 3", value: 3 },
]

export function Events() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [activeDay, setActiveDay] = useState(0)

  const filtered = allEvents.filter((e) => {
    const catMatch = activeCategory === "All" || e.category === activeCategory
    const dayMatch = activeDay === 0 || e.day === activeDay
    return catMatch && dayMatch
  })

  return (
    <section id="events" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Explore & Compete
          </p>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Featured Events
          </h2>
        </div>

        {/* Filters */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categoryFilters.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground glow-cyan"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {dayFilters.map((d) => (
              <button
                key={d.value}
                type="button"
                onClick={() => setActiveDay(d.value)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                  activeDay === d.value
                    ? "bg-accent text-accent-foreground glow-accent"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* Event Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <div
              key={`${event.name}-${event.day}`}
              className="glass group flex flex-col justify-between rounded-xl p-6 transition-all hover:border-primary/30"
            >
              <div>
                <span className="mb-3 inline-block rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                  {event.category}
                </span>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  {event.name}
                </h3>
                <div className="mt-3 flex flex-col gap-1.5 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5" /> Day {event.day}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5" /> {event.time}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5" /> {event.venue}
                  </span>
                </div>
              </div>
              <a
                href="#register"
                className="mt-5 inline-block w-full rounded-lg border border-primary/30 bg-primary/5 py-2.5 text-center text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
              >
                Register
              </a>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-muted-foreground">
            No events found for the selected filters.
          </p>
        )}
      </div>
    </section>
  )
}
