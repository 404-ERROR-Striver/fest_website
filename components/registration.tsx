"use client"

import React from "react"

import { useState } from "react"
import { CheckCircle2, Loader2 } from "lucide-react"

const eventOptions = [
  "Code Wars",
  "Hackathon",
  "Robotics Challenge",
  "Classical Dance",
  "Battle of Bands",
  "Street Play",
  "Painting Competition",
  "Debate",
  "Poetry Slam",
  "Cricket Tournament",
  "Basketball",
  "Fashion Show",
]

export function Registration() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  return (
    <section id="register" className="relative px-6 py-24">
      {/* Background accent */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-lg">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Secure Your Spot
          </p>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Get Your Fest Pass
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Register now to participate in events and get your digital QR pass.
          </p>
        </div>

        <div className="glass rounded-2xl p-8">
          {submitted ? (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground">
                Registration Successful!
              </h3>
              <p className="text-sm text-muted-foreground">
                Your fest pass has been generated. Check the QR pass section below.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-2 text-sm font-medium text-primary hover:underline"
              >
                Register another participant
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="w-full rounded-lg border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="college" className="mb-1.5 block text-sm font-medium text-foreground">
                  College Name
                </label>
                <input
                  id="college"
                  type="text"
                  required
                  placeholder="Enter your college name"
                  className="w-full rounded-lg border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded-lg border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="event" className="mb-1.5 block text-sm font-medium text-foreground">
                  Select Event
                </label>
                <select
                  id="event"
                  required
                  className="w-full rounded-lg border border-border bg-input px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="" className="bg-card text-foreground">Choose an event</option>
                  {eventOptions.map((ev) => (
                    <option key={ev} value={ev} className="bg-card text-foreground">
                      {ev}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:glow-cyan disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Registering...
                  </>
                ) : (
                  "Register & Get Pass"
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
