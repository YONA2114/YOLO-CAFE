import { Navigation } from "@/components/Navigation"
import { Hero } from "@/components/Hero"
import { SpecViewer } from "@/components/SpecViewer"
import { AIBattleScout } from "@/components/AIBattleScout"
import { PricingGrid } from "@/components/PricingGrid"
import { Gallery } from "@/components/Gallery"
import { ContactMap } from "@/components/ContactMap"
import { Trophy, Gamepad2, Users, Rocket, ExternalLink, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-primary selection:text-white">
      <Navigation />
      
      <Hero />
      
      <SpecViewer />
      
      <AIBattleScout />

      {/* Mini Tournament Hub Section */}
      <section id="tournaments" className="py-24 px-6 border-y border-white/5 bg-gradient-to-b from-transparent to-primary/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="font-headline text-5xl font-bold uppercase mb-6">LIVE <span className="text-primary">EVENTS</span></h2>
              <p className="text-muted-foreground text-lg">Weekly LAN tournaments, pro qualifiers, and community meetups. Navi Mumbai's competitive pulse starts here.</p>
            </div>
            <Button className="bg-primary hover:neon-glow h-14 px-8 rounded-xl font-headline uppercase tracking-widest text-sm">
              View All Brackets
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { game: "Valorant", name: "Seawoods Scrims #24", pool: "₹10,000", date: "Sun, 24th March" },
              { game: "EA FC 24", name: "Elite 1v1 Cup", pool: "₹5,000", date: "Sat, 30th March" },
              { game: "BGMI", name: "Cafe Conquest", pool: "₹15,000", date: "Sun, 7th April" },
              { game: "CS2", name: "Night Raid Pro", pool: "₹8,000", date: "Sat, 13th April" },
            ].map((ev, i) => (
              <div key={i} className="group p-6 rounded-2xl glassmorphism border-white/10 hover:border-primary/50 transition-all duration-300">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-2 rounded-lg bg-white/5">
                    <Trophy className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-[10px] font-headline font-bold uppercase tracking-[0.2em] text-primary">Incoming</span>
                </div>
                <h4 className="font-headline font-bold mb-1">{ev.name}</h4>
                <p className="text-xs text-muted-foreground mb-4 uppercase tracking-widest">{ev.game}</p>
                <div className="flex items-end justify-between mt-auto">
                  <div className="text-lg font-headline font-bold text-white">{ev.pool}</div>
                  <div className="text-[10px] text-muted-foreground uppercase">{ev.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PricingGrid />
      
      <Gallery />
      
      <ContactMap />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-primary/20">
                <Gamepad2 className="w-5 h-5 text-primary" />
              </div>
              <span className="font-headline font-bold text-lg tracking-tighter uppercase">NEXUS <span className="text-secondary">YOLO</span></span>
            </div>
            <p className="text-muted-foreground text-xs font-body max-w-xs text-center md:text-left">
              Elevating esports standards in Navi Mumbai. Built by gamers, for gamers.
            </p>
          </div>

          <div className="flex items-center gap-8">
            <a href="#" className="text-muted-foreground hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-white transition-colors"><ExternalLink className="w-5 h-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-white transition-colors"><Users className="w-5 h-5" /></a>
          </div>

          <div className="text-[10px] font-headline tracking-widest uppercase text-muted-foreground opacity-50">
            © 2024 YOLO Esports Cafe. All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* Floating CTA */}
      <div className="fixed bottom-8 right-8 z-40 hidden md:block">
        <Button className="h-14 w-14 rounded-full bg-primary neon-glow shadow-2xl p-0 flex items-center justify-center animate-bounce">
          <Rocket className="w-6 h-6 text-white" />
        </Button>
      </div>
    </main>
  )
}
