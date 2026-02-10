import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Categories } from "@/components/categories"
import { Events } from "@/components/events"
import { Schedule } from "@/components/schedule"
import { Registration } from "@/components/registration"
import { QrPass } from "@/components/qr-pass"
import { Sponsors } from "@/components/sponsors"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <Categories />
      <Events />
      <Schedule />
      <Registration />
      <QrPass />
      <Sponsors />
      <Footer />
    </main>
  )
}
