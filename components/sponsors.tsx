"use client"

const sponsors = [
  { name: "TechCorp", tier: "Platinum" },
  { name: "InnovateLabs", tier: "Platinum" },
  { name: "DigitalWave", tier: "Gold" },
  { name: "CloudNine", tier: "Gold" },
  { name: "ByteForce", tier: "Gold" },
  { name: "PixelPro", tier: "Silver" },
  { name: "CodeBase", tier: "Silver" },
  { name: "DataStream", tier: "Silver" },
]

function SponsorLogo({ name, tier }: { name: string; tier: string }) {
  const tierColors: Record<string, string> = {
    Platinum: "border-primary/40 hover:border-primary hover:glow-cyan",
    Gold: "border-amber-500/30 hover:border-amber-500/60",
    Silver: "border-muted-foreground/20 hover:border-muted-foreground/40",
  }

  return (
    <div
      className={`glass flex flex-col items-center justify-center gap-2 rounded-xl border p-6 transition-all ${tierColors[tier] || ""}`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/50 font-heading text-lg font-bold text-foreground">
        {name.charAt(0)}
      </div>
      <span className="text-sm font-medium text-foreground">{name}</span>
      <span className="text-xs text-muted-foreground">{tier}</span>
    </div>
  )
}

export function Sponsors() {
  return (
    <section id="sponsors" className="relative px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Our Backers
          </p>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl text-balance">
            Sponsors & Partners
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground leading-relaxed">
            UTKARSH is made possible by the generous support of our sponsors.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {sponsors.map((sponsor) => (
            <SponsorLogo key={sponsor.name} name={sponsor.name} tier={sponsor.tier} />
          ))}
        </div>
      </div>
    </section>
  )
}
