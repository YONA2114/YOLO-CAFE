'use client';

import { Navigation } from "@/components/Navigation"
import { Hero } from "@/components/Hero"
import { SpecViewer } from "@/components/SpecViewer"
import { AIBattleScout } from "@/components/AIBattleScout"
import { PricingGrid } from "@/components/PricingGrid"
import { Gallery } from "@/components/Gallery"
import { ContactMap } from "@/components/ContactMap"
import { TournamentHub } from "@/components/TournamentHub"
import { AdminDashboard } from "@/components/AdminDashboard"
import { Users, Rocket, ExternalLink, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { useUser } from "@/firebase";

export default function Home() {
  const instagramUrl = "https://www.instagram.com/yoloesportscafe?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
  const logo = PlaceHolderImages.find(img => img.id === "cafe-logo");
  const { profile } = useUser();

  return (
    <main className="min-h-screen bg-background selection:bg-primary selection:text-white">
      <Navigation />
      
      <Hero />
      
      {profile?.role === 'admin' && <AdminDashboard />}

      <SpecViewer />
      
      <AIBattleScout />

      <TournamentHub />

      <PricingGrid />
      
      <Gallery />
      
      <ContactMap />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-md overflow-hidden bg-primary/20">
                <Image 
                  src={logo?.imageUrl || "https://picsum.photos/seed/yolo-logo/400/400"} 
                  alt="YOLO Logo" 
                  fill 
                  className="object-cover"
                />
              </div>
              <span className="font-headline font-bold text-lg tracking-tighter uppercase">NEXUS <span className="text-secondary">YOLO</span></span>
            </div>
            <p className="text-muted-foreground text-xs font-body max-w-xs text-center md:text-left">
              Elevating esports standards in Navi Mumbai. Built by gamers, for gamers.
            </p>
          </div>

          <div className="flex items-center gap-8">
            <a href={instagramUrl} target="_blank" className="text-muted-foreground hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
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
        <Link 
          href="https://www.district.in/events/yolo-esports-cafe-navi-mumbai-2025-buy-tickets" 
          target="_blank"
        >
          <Button className="h-14 w-14 rounded-full bg-primary neon-glow shadow-2xl p-0 flex items-center justify-center animate-bounce">
            <Rocket className="w-6 h-6 text-white" />
          </Button>
        </Link>
      </div>
    </main>
  )
}
