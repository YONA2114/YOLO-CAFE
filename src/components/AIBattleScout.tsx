"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trophy, Users, Loader2, Sparkles } from "lucide-react"
import { aiBattleScout, type AiBattleScoutOutput } from "@/ai/flows/ai-battle-scout"
import { useToast } from "@/hooks/use-toast"

export function AIBattleScout() {
  const [loading, setLoading] = useState(false)
  const [genres, setGenres] = useState("")
  const [skillLevel, setSkillLevel] = useState<string>("Advanced")
  const [results, setResults] = useState<AiBattleScoutOutput | null>(null)
  const { toast } = useToast()

  const handleScout = async () => {
    const filteredGenres = genres.split(",").map(g => g.trim()).filter(g => g.length > 0)
    
    if (filteredGenres.length === 0) {
      toast({
        variant: "destructive",
        title: "Input Required",
        description: "Please enter at least one gaming genre to initiate the scout.",
      })
      return
    }
    
    setLoading(true)
    try {
      const data = await aiBattleScout({
        gameGenres: filteredGenres,
        skillLevel: skillLevel as 'Beginner' | 'Intermediate' | 'Advanced' | 'Pro'
      })
      setResults(data)
      toast({
        title: "Scout Complete",
        description: "Tactical intel has been updated with relevant squads and brackets.",
      })
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Neural Error",
        description: error.message || "The scouting engine failed to compute results.",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = (name: string) => {
    toast({
      title: "Tactical Request Sent",
      description: `Inquiry for ${name} has been broadcasted to team leads.`,
    })
  }

  return (
    <section id="scout" className="py-24 px-6 bg-primary/5">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 mb-6">
          <Sparkles className="w-4 h-4 text-secondary" />
          <span className="text-xs font-headline tracking-[0.2em] uppercase font-bold text-secondary">Neural Interface</span>
        </div>
        
        <h2 className="font-headline text-5xl font-bold mb-6 uppercase">AI BATTLE <span className="text-secondary">SCOUT</span></h2>
        <p className="text-muted-foreground mb-12 text-lg">Our tactical engine analyzes your profile to find elite squads and high-stakes tournaments matching your skill level.</p>

        <Card className="p-4 mb-16 glassmorphism border-white/10">
          <div className="flex flex-col md:flex-row gap-4">
            <Input 
              placeholder="Enter genres (e.g. FPS, MOBA, Battle Royale)" 
              className="flex-1 bg-black/20 border-white/10 text-white h-14 font-body placeholder:text-white/20"
              value={genres}
              onChange={(e) => setGenres(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleScout()}
            />
            <div className="w-full md:w-48">
              <Select value={skillLevel} onValueChange={setSkillLevel}>
                <SelectTrigger className="h-14 bg-black/20 border-white/10">
                  <SelectValue placeholder="Skill Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                  <SelectItem value="Pro">Pro</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button 
              onClick={handleScout} 
              disabled={loading}
              className="h-14 px-8 bg-secondary hover:bg-secondary/80 text-background font-headline font-bold uppercase tracking-widest transition-all duration-300 rounded-xl"
            >
              {loading ? <Loader2 className="animate-spin" /> : "Initiate Scout"}
            </Button>
          </div>
        </Card>

        {results && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Squads */}
            <div className="space-y-6">
              <h3 className="flex items-center gap-2 font-headline text-xl text-left uppercase tracking-widest text-secondary">
                <Users className="w-5 h-5" /> Recommended Squads
              </h3>
              {results.recommendedSquads.map((squad, i) => (
                <Card key={i} className="p-6 text-left glassmorphism border-secondary/20 hover:border-secondary transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg font-headline">{squad.name}</h4>
                    <Badge variant="outline" className="border-secondary text-secondary">{squad.game}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{squad.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] uppercase font-headline tracking-widest opacity-60">Req. Skill: {squad.requiredSkillLevel}</div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-xs text-secondary p-0 h-auto uppercase tracking-tighter hover:bg-transparent"
                      onClick={() => handleRegister(squad.name)}
                    >
                      Apply Now →
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Tournaments */}
            <div className="space-y-6">
              <h3 className="flex items-center gap-2 font-headline text-xl text-left uppercase tracking-widest text-primary">
                <Trophy className="w-5 h-5" /> Active Brackets
              </h3>
              {results.recommendedTournaments.map((tourney, i) => (
                <Card key={i} className="p-6 text-left glassmorphism border-primary/20 hover:border-primary transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg font-headline">{tourney.name}</h4>
                    <Badge className="bg-primary text-white">{tourney.prizePool}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mb-4">{tourney.game} • {tourney.date}</div>
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] uppercase font-headline tracking-widest opacity-60">Min Level: {tourney.minSkillLevel}</div>
                    <Button 
                      variant="link" 
                      className="p-0 text-primary hover:text-primary/80 h-auto font-headline text-xs uppercase tracking-widest"
                      onClick={() => handleRegister(tourney.name)}
                    >
                      Register →
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
