"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Clapperboard, Plus, Play, Pause, Volume2, VolumeX } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Reel {
  id: string
  url: string
  title: string
}

export function ReelGrid() {
  const { toast } = useToast()
  const [reels, setReels] = useState<Reel[]>([
    {
      id: "1",
      url: "https://cdn.corenexis.com/files/c/placeholder-reel-1.mp4",
      title: "Arena Peak Performance"
    },
    {
      id: "2",
      url: "https://cdn.corenexis.com/files/c/placeholder-reel-2.mp4",
      title: "360Hz Gameplay"
    }
  ])
  
  const [newReelUrl, setNewReelUrl] = useState("")
  const [newReelTitle, setNewReelTitle] = useState("")
  const [isMuted, setIsMuted] = useState(true)

  const handleUpload = () => {
    if (!newReelUrl) {
      toast({
        variant: "destructive",
        title: "URL Required",
        description: "Please provide a valid video URL to upload.",
      })
      return
    }

    const newReel: Reel = {
      id: Math.random().toString(36).substr(2, 9),
      url: newReelUrl,
      title: newReelTitle || "New Highlight"
    }

    setReels([newReel, ...reels])
    setNewReelUrl("")
    setNewReelTitle("")
    toast({
      title: "Reel Uploaded",
      description: "Your highlight has been added to the Cyber Reels feed.",
    })
  }

  return (
    <section id="reels" className="py-24 px-6 bg-black/60">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="font-headline text-5xl font-bold uppercase mb-4 tracking-tighter">
              CYBER <span className="text-secondary">REELS</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Catch the latest high-octane highlights from the YOLO Arena floor.
            </p>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="h-14 px-8 bg-secondary hover:bg-secondary/80 text-background rounded-xl font-headline font-bold uppercase tracking-widest transition-all">
                <Plus className="w-5 h-5 mr-2" /> Upload Reel
              </Button>
            </DialogTrigger>
            <DialogContent className="glassmorphism border-secondary/20 text-white">
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl uppercase font-bold text-secondary">Upload Highlight</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="space-y-2">
                  <Label htmlFor="url" className="text-xs uppercase tracking-widest font-bold">Video URL</Label>
                  <Input 
                    id="url" 
                    placeholder="Enter MP4 or stream URL..." 
                    value={newReelUrl}
                    onChange={(e) => setNewReelUrl(e.target.value)}
                    className="bg-black/40 border-white/10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-xs uppercase tracking-widest font-bold">Caption</Label>
                  <Input 
                    id="title" 
                    placeholder="Give it a title..." 
                    value={newReelTitle}
                    onChange={(e) => setNewReelTitle(e.target.value)}
                    className="bg-black/40 border-white/10"
                  />
                </div>
                <Button onClick={handleUpload} className="w-full bg-secondary text-background font-headline uppercase font-bold h-12">
                  Publish Reel
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reels.map((reel) => (
            <Card key={reel.id} className="group relative overflow-hidden aspect-[9/16] rounded-3xl bg-black border-none shadow-2xl">
              <video 
                src={reel.url} 
                className="h-full w-full object-cover"
                loop
                muted={isMuted}
                autoPlay
                playsInline
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-full bg-secondary/20 backdrop-blur-md">
                    <Clapperboard className="w-3 h-3 text-secondary" />
                  </div>
                  <span className="text-[10px] font-headline font-bold uppercase tracking-[0.2em] text-secondary">Arena Exclusive</span>
                </div>
                <h4 className="font-headline font-bold text-lg text-white leading-tight uppercase">{reel.title}</h4>
              </div>

              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="absolute top-6 right-6 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:bg-black/60 transition-all"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </Card>
          ))}
          
          {/* Empty State / Coming Soon */}
          {reels.length < 4 && Array.from({ length: 4 - reels.length }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-[9/16] rounded-3xl border-2 border-dashed border-white/5 flex flex-col items-center justify-center gap-4 text-muted-foreground opacity-20 hover:opacity-40 transition-opacity">
              <div className="w-12 h-12 rounded-full border-2 border-current flex items-center justify-center">
                <Plus className="w-6 h-6" />
              </div>
              <span className="font-headline text-xs uppercase tracking-widest font-bold">Add Spot</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
