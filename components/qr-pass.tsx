"use client"

import { QrCode, User, Calendar, MapPin } from "lucide-react"

export function QrPass() {
  return (
    <section id="qr-pass" className="relative px-6 py-24">
      <div className="mx-auto max-w-md">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Your Digital Pass
          </p>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Fest QR Pass
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Show this QR code at the entry gate for quick access.
          </p>
        </div>

        {/* Pass Card */}
        <div className="glass overflow-hidden rounded-2xl">
          {/* Header band */}
          <div className="bg-gradient-to-r from-primary/20 to-accent/20 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-heading text-lg font-bold text-foreground">UTKARSH 2026</p>
                <p className="text-xs text-muted-foreground">Babu Banarasi Das University</p>
              </div>
              <span className="rounded-md bg-primary/20 px-3 py-1 text-xs font-semibold text-primary">
                ALL ACCESS
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-6 p-6">
            {/* QR Code placeholder */}
            <div className="flex h-48 w-48 items-center justify-center rounded-xl border-2 border-dashed border-border bg-secondary/30">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <QrCode className="h-16 w-16" />
                <span className="text-xs">QR Code</span>
              </div>
            </div>

            {/* User Info */}
            <div className="w-full flex flex-col gap-3">
              <div className="flex items-center gap-3 rounded-lg bg-secondary/30 px-4 py-3">
                <User className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Attendee</p>
                  <p className="text-sm font-medium text-foreground">John Doe</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-secondary/30 px-4 py-3">
                <Calendar className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Valid For</p>
                  <p className="text-sm font-medium text-foreground">26 - 28 (All 3 Days)</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg bg-secondary/30 px-4 py-3">
                <MapPin className="h-4 w-4 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Event</p>
                  <p className="text-sm font-medium text-foreground">Hackathon</p>
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-muted-foreground">
              Show this QR at entry. Keep your phone charged and screen brightness high.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
