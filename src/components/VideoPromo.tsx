"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog"
import { Maximize2, X } from "lucide-react"
import { cn } from "@/lib/utils"

export function VideoPromo() {
  const [isVisible, setIsVisible] = useState(false)
  const [isClosed, setIsClosed] = useState(false)
  
  // High-energy arena video from Instagram CDN
  const videoUrl = "https://scontent-cph2-1.cdninstagram.com/o1/v/t2/f2/m367/AQORbcVNIpd4De7xNhmnmx4JQAe3CayXgsIUofHkeytZhfVqW2vl-CYvmsNCMlZTyRRlyGqe2fw2T0x_v4qSxIBnzwAqZockgbl51mg.mp4?_nc_cat=108&_nc_sid=5e9851&_nc_ht=scontent-cph2-1.cdninstagram.com&_nc_ohc=W3RhbFelrLMQ7kNvwHlIq_0&efg=eyJ2ZW5jb2RlX3RhZyI6Inhwdl9wcm9ncmVzc2l2ZS5JTlNUQUdSQU0uQ0xJUFMuQzMuNzIwLmRhc2hfYmFzZWxpbmVfMV92MSIsInhwdl9hc3NldF9pZCI6MjA3NTMxNzQ4NjMwNjMxNCwiYXNzZXRfYWdlX2RheXMiOjQyNCwidmlfdXNlY2FzZV9pZCI6MTAwOTksImR1cmF0aW9uX3MiOjIzLCJ1cmxnZW5fc291cmNlIjoid3d3In0%3D&ccb=17-1&vs=f1d3a05df6b684da&_nc_vs=HBksFQIYQGlnX2VwaGVtZXJhbC8xOTQxODlENjdDMUJGNzFBRjg0RkIyRkRFRDY5NEI5M192aWRlb19kYXNoaW5pdC5tcDQVAALIARIAFQIYR2lnX3hwdl9yZWVsc19wZXJtYW5lbnRfc3JfcHJvZC8xMzM4NTM5NTc3NDc5Mjc3XzI2NTAzODUzMzI0MzA3NTM0NTMubXA0FQICyAESACgAGAAbAogHdXNlX29pbAExEnByb2dyZXNzaXZlX3JlY2lwZQExFQAAJpSQipmw368HFQIoAkMzLBdAN5DlYEGJNxgSZGFzaF9iYXNlbGluZV8xX3YxEQB1_gdl5p0BAA&_nc_gid=IxNeeA13Zn6Ap1nYGry4fg&_nc_zt=28&_nc_ss=7a3ba&oh=00_Af5dmMbEgfni2h8NkjTsxlTCehNJbupOvz-dyaW-ubJq2w&oe=6A18781D"

  useEffect(() => {
    // Show after a short delay for better UX
    const timer = setTimeout(() => setIsVisible(true), 2000)
    return () => clearTimeout(timer)
  }, [])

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
            <div className="relative w-20 h-28 md:w-24 md:h-36 rounded-2xl overflow-hidden border-2 border-primary/40 shadow-2xl cursor-pointer hover:scale-105 transition-transform duration-300 neon-glow">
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
                <div className="p-1.5 rounded-full bg-primary/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity transform scale-75 group-hover:scale-100">
                  <Maximize2 className="w-4 h-4 text-white" />
                </div>
              </div>
              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-1.5 bg-gradient-to-t from-black/80 to-transparent text-center">
                <span className="text-[7px] font-headline font-bold uppercase tracking-widest text-white drop-shadow-md">Visit Now</span>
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
