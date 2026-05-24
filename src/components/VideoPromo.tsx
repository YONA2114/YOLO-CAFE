"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog"
import { Maximize2, X, Play } from "lucide-react"
import { cn } from "@/lib/utils"

export function VideoPromo() {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosed, setIsClosed] = useState(false)
  
  // Video URL - using a placeholder that represents the arena feel
  const videoUrl = "https://cdn.corenexis.com/files/c/placeholder-reel-1.mp4"

  useEffect(() => {
    // Show after a short delay for better UX
    const timer = setTimeout(() => setIsVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (isClosed) return null

  return (
    <div 
      className={cn(
        "fixed bottom-24 left-6 z-50 transition-all duration-1000 transform",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
      )}
    >
      <div className="group relative">
        {/* Close Button */}
        <button 
          onClick={() => setIsClosed(true)}
          className="absolute -top-3 -right-3 z-[60] p-1.5 rounded-full bg-black/80 border border-white/10 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive"
        >
          <X className="w-3 h-3" />
        </button>

        <Dialog>
          <DialogTrigger asChild>
            <div className="relative w-28 h-40 md:w-36 md:h-52 rounded-2xl overflow-hidden border-2 border-primary/40 shadow-2xl cursor-pointer hover:scale-105 transition-transform duration-300 neon-glow">
              <video
                src={videoUrl}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors flex items-center justify-center">
                <div className="p-2 rounded-full bg-primary/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity transform scale-75 group-hover:scale-100">
                  <Maximize2 className="w-5 h-5 text-white" />
                </div>
              </div>
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-[8px] font-headline font-bold uppercase tracking-widest text-white drop-shadow-md">Arena Live</span>
                </div>
              </div>
            </div>
          </DialogTrigger>
          
          <DialogContent className="max-w-[95vw] md:max-w-5xl p-0 bg-black border-none overflow-hidden rounded-3xl">
            <DialogTitle className="sr-only">Nexus YOLO Arena Experience</DialogTitle>
            <div className="relative aspect-video w-full bg-black">
               <video
                src={videoUrl}
                controls
                autoPlay
                className="w-full h-full"
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
