"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const logoUrl = "https://plain-apac-prod-public.komododecks.com/202607/21/DD7EOMLLgnrPPcv1gAKZ/image.jpg";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleBook = () => {
    const pricingSection = document.getElementById('pricing')
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const navLinks = [
    { name: "Arena", href: "#arena" },
    { name: "Pricing", href: "#pricing" },
    { name: "Location", href: "#contact" },
  ]

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-primary/20 py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 overflow-hidden rounded-lg group-hover:neon-glow transition-all duration-300">
            <Image 
              src={logoUrl} 
              alt="Nexus YOLO Logo" 
              fill 
              className="object-contain"
              priority
            />
          </div>
          <span className="font-headline font-bold text-xl tracking-tighter neon-text uppercase">
            NEXUS <span className="text-secondary">YOLO</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="font-headline font-medium text-sm uppercase tracking-widest hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-4 border-l border-white/10 pl-8">
            <Button 
              onClick={handleBook}
              className="bg-primary hover:bg-primary/80 text-white font-headline tracking-widest text-xs uppercase neon-glow"
            >
              Book Setup
            </Button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-primary/20 md:hidden animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-6 gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="font-headline font-medium text-lg uppercase tracking-widest text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Button 
              onClick={handleBook}
              className="bg-primary hover:bg-primary/80 text-white font-headline tracking-widest w-full"
            >
              Book Setup
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
