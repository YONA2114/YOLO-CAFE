"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown, Play, Zap } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"

interface Particle {
  width: string;
  height: string;
  left: string;
  top: string;
  delay: string;
  duration: string;
}

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-bg")
  const { toast } = useToast()
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    // Generate random particle styles only on the client to avoid hydration mismatch
    const newParticles = [...Array(20)].map(() => ({
      width: Math.random() * 300 + 50 + 'px',
      height: Math.random() * 300 + 50 + 'px',
      left: Math.random() * 100 + '%',
      top: Math.random() * 100 + '%',
      delay: Math.random() * 10 + 's',
      duration: Math.random() * 10 + 10 + 's'
    }))
    setParticles(newParticles)
  }, [])

  const handleBook = () => {
    toast({
      title: "Tactical Booking",
      description: "Directing you to the Seawoods Arena reservation portal.",
    })
  }

  const handleExplore = () => {
    const arena = document.getElementById('arena')
    if (arena) {
      arena.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with Grid and Glow */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={heroImage?.imageUrl || ""} 
          alt="Gaming Room"
          fill
          className="object-cover opacity-30 scale-105"
          priority
          data-ai-hint="gaming setup"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/40 to-background" />
        <div className="absolute inset-0 cyber-grid opacity-20" />
      </div>

      {/* Floating Particles/Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-primary/20 blur-xl animate-float"
            style={{
              width: p.width,
              height: p.height,
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              animationDuration: p.duration
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-bounce">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-xs font-headline tracking-widest uppercase font-semibold text-primary">Now Live in Seawoods</span>
        </div>
        
        <h1 className="font-headline font-bold text-6xl md:text-8xl lg:text-9xl mb-6 tracking-tighter leading-none">
          YOLO <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">ESPORTS</span> CAFÉ
        </h1>
        
        <p className="font-body text-lg md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Navi Mumbai’s Ultimate <span className="text-white font-semibold">360Hz Gaming Arena</span>. High-performance rigs for the elite competitive gamer.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button 
            size="lg" 
            onClick={handleBook}
            className="h-16 px-10 bg-primary hover:bg-primary/90 text-white rounded-full font-headline tracking-widest text-sm uppercase neon-glow group"
          >
            Book Your Setup
            <Play className="w-4 h-4 ml-2 fill-current transition-transform group-hover:scale-110" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            onClick={handleExplore}
            className="h-16 px-10 border-white/20 hover:bg-white/5 rounded-full font-headline tracking-widest text-sm uppercase glassmorphism"
          >
            Explore Arena
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2 opacity-50">
          <span className="text-[10px] font-headline tracking-[0.3em] uppercase">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>
    </section>
  )
}
