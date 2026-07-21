'use client';

import { Navigation } from "@/components/Navigation"
import { Hero } from "@/components/Hero"
import { SpecViewer } from "@/components/SpecViewer"
import { Gallery } from "@/components/Gallery"
import { PricingGrid } from "@/components/PricingGrid"
import { ContactMap } from "@/components/ContactMap"
import { VideoPromo } from "@/components/VideoPromo"
import { Rocket, ExternalLink, Instagram, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Home() {
  const instagramUrl = "https://www.instagram.com/yoloesportscafe?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
  const logoUrl = "https://plain-apac-prod-public.komododecks.com/202607/21/DD7EOMLLgnrPPcv1gAKZ/image.jpg";
  const phone = "918169913338";

  const handleWhatsAppGeneral = () => {
    const text = "Hi Nexus YOLO! I am interested in booking a gaming session. Please provide me with more information.";
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <main className="min-h-screen bg-background selection:bg-primary selection:text-white">
      <Navigation />
      
      <Hero />
      
      <SpecViewer />

      <Gallery />
      
      <PricingGrid />
      
      <ContactMap />

      {/* Video Ad/Promo Pop-up */}
      <VideoPromo />

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 bg-black/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 overflow-hidden rounded-lg">
                <Image 
                  src={logoUrl} 
                  alt="Nexus YOLO Logo" 
                  fill 
                  className="object-contain"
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

      {/* Floating WhatsApp CTA */}
      <div className="fixed bottom-8 right-8 z-40 block">
        <Button 
          onClick={handleWhatsAppGeneral}
          className="h-14 w-14 rounded-full bg-primary neon-glow shadow-2xl p-0 flex items-center justify-center animate-bounce"
        >
          <Rocket className="w-6 h-6 text-white" />
        </Button>
      </div>
    </main>
  )
}
