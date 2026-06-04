
"use client"

import { useState, useEffect, useRef } from "react"
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog"
import { Maximize2, X } from "lucide-react"
import { cn } from "@/lib/utils"

export function VideoPromo() {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosed, setIsClosed] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  
  // High-energy arena video ID from Google Drive
  const videoId = "1wxZ5WuNGl_evyX8vLDhfFAjeMMxyqsHG"
  // Using the most reliable direct download link format for Drive videos
  const videoUrl = `https://drive.google.com/uc?export=download&id=${videoId}`

  useEffect(() => {
    // Show after a short delay for better UX
    const timer = setTimeout(() => setIsVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  // Explicitly trigger play when visible to bypass some autoplay restrictions
  useEffect(() => {
    if (isVisible && videoRef.current) {
      const playPromise = videoRef.current.play()
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log("Autoplay was prevented:", error)
        })
      }
    }
  }, [isVisible])

  if (isClosed) return null

  return (
    <div 
      className={cn(
        "fixed bottom-32 right-8 z-50 transition-all duration-1000 transform",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
      )}
    >
      <div className="group relative">
        {/* Close Button */}
        <button 
          onClick={() => setIsClosed(true)}
          className="absolute -top-2 -right-2 z-[60] p-1 rounded-full bg-black/80 border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive"
        >
          <X className="w-3 h-3" />
        </button>

        <Dialog>
          <DialogTrigger asChild>
            <div className="relative w-20 h-28 md:w-24 md:h-36 rounded-2xl overflow-hidden border-2 border-primary/40 shadow-2xl cursor-pointer hover:scale-105 transition-transform duration-300 neon-glow bg-black">
              <video
                ref={videoRef}
                src={videoUrl}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors flex items-center justify-center">
                <div className="p-2 rounded-full bg-primary/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity transform scale-75 group-hover:scale-100">
                  <Maximize2 className="w-4 h-4 text-white" />
                </div>
              </div>
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-1.5 bg-gradient-to-t from-black/80 to-transparent text-center">
                <span className="text-[7px] font-headline font-bold uppercase tracking-widest text-white drop-shadow-md">Visit Now</span>
              </div>
            </div>
          </DialogTrigger>
          
          <DialogContent className="max-w-[95vw] md:max-w-5xl p-0 bg-black border-none overflow-hidden rounded-3xl shadow-2xl">
            <DialogTitle className="sr-only">Nexus YOLO Arena Experience</DialogTitle>
            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
               <video
                src={videoUrl}
                controls
                autoPlay
                className="w-full h-full max-h-[85vh]"
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
