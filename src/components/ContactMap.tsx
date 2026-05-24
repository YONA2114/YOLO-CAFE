"use client"

import { Button } from "@/components/ui/button"
import { MapPin, Phone, MessageCircle, Instagram, Mail, ExternalLink } from "lucide-react"

export function ContactMap() {
  const googleMapsUrl = "https://www.google.com/maps/search/?api=1&query=YOLO+Esports+Cafe+Seawoods+Navi+Mumbai";
  const instagramUrl = "https://www.instagram.com/yoloesportscafe?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";

  const handleGetDirections = () => {
    window.open(googleMapsUrl, "_blank");
  };

  const handleInstagramClick = () => {
    window.open(instagramUrl, "_blank");
  };

  return (
    <section id="contact" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-12">
            <div>
              <h2 className="font-headline text-5xl font-bold mb-6 tracking-tight uppercase">JOIN THE <span className="text-primary">BATTLE</span></h2>
              <p className="text-muted-foreground text-lg mb-8">Ready to secure your slot? We're open 24/7 in the heart of Seawoods.</p>
              
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 font-headline font-bold text-xs uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Operational Status: Full Power (24/7)
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl glassmorphism border-primary/20 hover:border-primary transition-all duration-300">
                <MapPin className="w-8 h-8 text-primary mb-4" />
                <h4 className="font-headline font-bold uppercase tracking-widest text-sm mb-2">Location</h4>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  CHS, Plot no. 30-31, Seawoods West, Sector 44A, Seawoods, Navi Mumbai 400706
                </p>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={handleGetDirections}
                  className="w-full border-primary/20 hover:border-primary hover:bg-primary/10 text-[10px] uppercase font-bold tracking-widest"
                >
                  <ExternalLink className="w-3 h-3 mr-1" /> Get Directions
                </Button>
              </div>

              <div className="p-6 rounded-2xl glassmorphism border-secondary/20 hover:border-secondary transition-all duration-300">
                <Phone className="w-8 h-8 text-secondary mb-4" />
                <h4 className="font-headline font-bold uppercase tracking-widest text-sm mb-2">Direct Link</h4>
                <p className="text-muted-foreground text-sm">+91 81699 13338</p>
                <div className="mt-4 flex gap-2">
                  <Button 
                    size="sm" 
                    className="bg-secondary/20 hover:bg-secondary/30 text-secondary h-8 px-3 rounded-lg text-[10px] uppercase font-bold tracking-widest border border-secondary/30"
                    onClick={() => window.open("https://wa.me/918169913338", "_blank")}
                  >
                    <MessageCircle className="w-3 h-3 mr-1" /> WhatsApp
                  </Button>
                </div>
              </div>

              <div className="p-6 rounded-2xl glassmorphism border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer" onClick={handleInstagramClick}>
                <Instagram className="w-8 h-8 text-white mb-4" />
                <h4 className="font-headline font-bold uppercase tracking-widest text-sm mb-2">Social Feed</h4>
                <p className="text-muted-foreground text-sm">@yoloesportscafe</p>
              </div>

              <div className="p-6 rounded-2xl glassmorphism border-primary/20 hover:border-primary transition-all duration-300">
                <Mail className="w-8 h-8 text-primary mb-4" />
                <h4 className="font-headline font-bold uppercase tracking-widest text-sm mb-2">Collaborations</h4>
                <p className="text-muted-foreground text-sm">nexus@yoloesports.com</p>
              </div>
            </div>
          </div>

          <div className="h-[600px] w-full rounded-3xl overflow-hidden border border-white/10 relative group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3772.2618991763784!2d73.01633517596007!3d19.008119782181613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c393716e255f%3A0x67303f8f10640097!2sYOLO%20Esports%20Cafe!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute inset-0 pointer-events-none border-[12px] border-background" />
            <div 
              className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-20 transition-opacity cursor-pointer flex items-center justify-center"
              onClick={handleGetDirections}
            >
              <div className="bg-background/80 backdrop-blur-md px-6 py-3 rounded-full border border-primary/20 scale-90 group-hover:scale-100 transition-transform flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="font-headline font-bold uppercase text-xs tracking-widest">Open in Maps</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
