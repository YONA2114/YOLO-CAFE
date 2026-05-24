"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Trophy, Users, Loader2, Sparkles } from "lucide-react"
import { aiBattleScout, type AiBattleScoutOutput } from "@/ai/flows/ai-battle-scout"

export function AIBattleScout() {
  const [loading, setLoading] = useState(false)
  const [genres, setGenres] = useState("")
  const [results, setResults] = useState<AiBattleScoutOutput | null>(null)

  const handleScout = async () => {
    if (!genres) return
    setLoading(true)
    try {
      const data = await aiBattleScout({
        gameGenres: genres.split(",").map(g => g.trim()),
        skillLevel: "Advanced"
      })
      setResults(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="scout" className="py-24 px-6 bg-primary/5">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 mb-6">
          <Sparkles className="w-4 h-4 text-secondary" />
          <span className="text-xs font-headline tracking-[0.2em] uppercase font-bold text-secondary">Neural Interface</span>
        </div>
        
        <h2 className="font-headline text-5xl font-bold mb-6">AI BATTLE <span className="text-secondary">SCOUT</span></h2>
        <p className="text-muted-foreground mb-12 text-lg">Our tactical engine analyzes your profile to find elite squads and high-stakes tournaments matching your skill level.</p>

        <div className="flex flex-col md:flex-row gap-4 mb-16 p-2 rounded-2xl bg-white/5 border border-white/10 glassmorphism">
          <Input 
            placeholder="Enter preferred genres (e.g. FPS, MOBA, Battle Royale)" 
            className="flex-1 bg-transparent border-none text-white h-14 font-body placeholder:text-white/20"
            value={genres}
            onChange={(e) => setGenres(e.target.value)}
          />
          <Button 
            onClick={handleScout} 
            disabled={loading}
            className="h-14 px-8 bg-secondary hover:bg-secondary/80 text-background font-headline font-bold uppercase tracking-widest transition-all duration-300 rounded-xl"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Initiate Scout"}
          </Button>
        </div>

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
                  <div className="text-[10px] uppercase font-headline tracking-widest opacity-60">Req. Skill: {squad.requiredSkillLevel}</div>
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
                  <Button variant="link" className="p-0 text-primary hover:text-primary/80 h-auto font-headline text-xs uppercase tracking-widest">Register Now →</Button>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}