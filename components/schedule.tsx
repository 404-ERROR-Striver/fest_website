"use client"

import { useState } from "react"
import { Clock, MapPin } from "lucide-react"

const schedule = {
  1: [
    { time: "8:00 AM", event: "Inauguration Ceremony", venue: "Main Auditorium", type: "ceremony" },
    { time: "9:00 AM", event: "Cricket Tournament Begins", venue: "Sports Ground", type: "sports" },
    { time: "10:00 AM", event: "Code Wars", venue: "CS Lab 1", type: "technical" },
    { time: "10:00 AM", event: "Painting Competition", venue: "Art Gallery", type: "finearts" },
    { time: "11:00 AM", event: "Hackathon Kickoff", venue: "Main Auditorium", type: "technical" },
    { time: "2:00 PM", event: "Classical Dance", venue: "Open Stage", type: "cultural" },
    { time: "4:00 PM", event: "Quiz Prelims", venue: "Seminar Hall", type: "literary" },
    { time: "7:00 PM", event: "DJ Night", venue: "Main Stage", type: "cultural" },
  ],
  2: [
    { time: "9:00 AM", event: "Robotics Challenge", venue: "Workshop Hall", type: "technical" },
    { time: "10:00 AM", event: "Debate Competition", venue: "Seminar Hall", type: "literary" },
    { time: "11:00 AM", event: "Cooking Without Fire", venue: "HM Lab", type: "hotel" },
    { time: "1:00 PM", event: "Photography Walk", venue: "Campus", type: "finearts" },
    { time: "3:00 PM", event: "Basketball Finals", venue: "Indoor Court", type: "sports" },
    { time: "4:00 PM", event: "Stand-Up Comedy", venue: "Open Stage", type: "cultural" },
    { time: "6:00 PM", event: "Battle of Bands", venue: "Main Stage", type: "cultural" },
  ],
  3: [
    { time: "9:00 AM", event: "Hackathon Judging", venue: "Main Auditorium", type: "technical" },
    { time: "10:00 AM", event: "Cricket Finals", venue: "Sports Ground", type: "sports" },
    { time: "11:00 AM", event: "Street Play", venue: "Open Stage", type: "cultural" },
    { time: "2:00 PM", event: "Poetry Slam", venue: "Seminar Hall", type: "literary" },
    { time: "4:00 PM", event: "Award Ceremony", venue: "Main Auditorium", type: "ceremony" },
    { time: "7:00 PM", event: "Fashion Show", venue: "Main Stage", type: "cultural" },
    { time: "9:00 PM", event: "Closing Ceremony & Star Night", venue: "Main Stage", type: "ceremony" },
  ],
} as const

type DayKey = keyof typeof schedule

const typeColors: Record<string, string> = {
  ceremony: "bg-amber-500/20 text-amber-400",
  technical: "bg-cyan-500/20 text-cyan-400",
  cultural: "bg-pink-500/20 text-pink-400",
  sports: "bg-orange-500/20 text-orange-400",
  literary: "bg-emerald-500/20 text-emerald-400",
  finearts: "bg-violet-500/20 text-violet-400",
  hotel: "bg-rose-500/20 text-rose-400",
}

export function Schedule() {
  const [activeDay, setActiveDay] = useState<DayKey>(1)

  return (
    <section id="schedule" className="relative px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Plan Your Fest
          </p>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Event Schedule
          </h2>
        </div>

        {/* Day tabs */}
        <div className="mb-10 flex justify-center gap-3">
          {([1, 2, 3] as DayKey[]).map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setActiveDay(day)}
              className={`rounded-lg px-6 py-3 text-sm font-semibold transition-all ${
                activeDay === day
                  ? "bg-primary text-primary-foreground glow-cyan"
                  : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              Day {day}
              <span className="ml-2 text-xs opacity-70">(26 + {day - 1})</span>
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 h-full w-px bg-border sm:left-8" />

          <div className="flex flex-col gap-6">
            {schedule[activeDay].map((item, idx) => (
              <div key={`${item.event}-${idx}`} className="relative flex gap-4 pl-14 sm:pl-20">
                {/* Dot */}
                <div className="absolute left-[18px] top-3 h-3 w-3 rounded-full border-2 border-primary bg-background sm:left-[26px]" />

                {/* Time label */}
                <div className="hidden sm:block absolute left-0 top-2 w-16 text-right text-xs font-medium text-muted-foreground">
                  {/* placeholder for alignment */}
                </div>

                <div className="glass w-full rounded-xl p-5 transition-all hover:border-primary/20">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-heading text-base font-semibold text-foreground">
                        {item.event}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {item.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {item.venue}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`rounded-md px-2.5 py-1 text-xs font-medium ${typeColors[item.type] || "bg-secondary text-muted-foreground"}`}
                    >
                      {item.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
