"use client"

import { Card } from "@/components/ui/card"
import { Cpu, Monitor, Zap, Gamepad2, MousePointer2 } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import Image from "next/image"

const RIGS = [
  {
    title: "Elite 360Hz Rigs",
    specs: "RTX 4090 | Core i9 | 360Hz BenQ",
    icon: <Monitor className="w-6 h-6" />,
    color: "primary",
    image: PlaceHolderImages.find(img => img.id === "rig-360hz")?.imageUrl
  },
  {
    title: "PS5 Lounge",
    specs: "4K 120Hz | DualSense Edge | Luxury Seating",
    icon: <Gamepad2 className="w-6 h-6" />,
    color: "accent",
    image: PlaceHolderImages.find(img => img.id === "ps5-lounge")?.imageUrl
  },
  {
    title: "Racing Sim Zone",
    specs: "Direct Drive Wheel | Fanatec Pedals | Bucket Seats",
    icon: <Zap className="w-6 h-6" />,
    color: "primary",
    image: PlaceHolderImages.find(img => img.id === "racing-sim")?.imageUrl
  }
]

export function SpecViewer() {
  return (
    <section id="arena" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4">GAMING <span className="text-primary">ARENA</span></h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Engineered for absolute performance. Zero lag. High FPS. Pure adrenaline.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {RIGS.map((rig, i) => (
            <Card key={i} className="group relative overflow-hidden glassmorphism border-none h-[450px] transition-all duration-500 hover:-translate-y-2">
              <div className="absolute inset-0 z-0">
                <Image 
                  src={rig.image || ""} 
                  alt={rig.title}
                  fill
                  className="object-cover opacity-40 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  data-ai-hint="gaming equipment"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
              </div>
              
              <div className="relative z-10 h-full p-8 flex flex-col justify-end">
                <div className={`p-3 w-fit rounded-xl mb-4 transition-all duration-300 ${rig.color === 'primary' ? 'bg-primary/20 text-primary group-hover:neon-glow' : 'bg-accent/20 text-accent group-hover:cyan-glow'}`}>
                  {rig.icon}
                </div>
                <h3 className="font-headline text-2xl font-bold mb-2 uppercase tracking-tight">{rig.title}</h3>
                <p className="text-muted-foreground text-sm font-body mb-6">{rig.specs}</p>
                <div className="h-1 w-0 group-hover:w-full transition-all duration-500 bg-primary" />
              </div>
              
              {/* RGB Border effect */}
              <div className="absolute inset-0 border border-primary/0 group-hover:border-primary/40 transition-all duration-500 rounded-[inherit]" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
