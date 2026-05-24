'use client';

import { Button } from "@/components/ui/button"
import { Trophy, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useFirestore, useCollection, useUser, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy, deleteDoc, doc } from "firebase/firestore"
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export function TournamentHub() {
  const { toast } = useToast()
  const db = useFirestore()
  const { profile } = useUser()
  
  const tourneyQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'tournaments'), orderBy('createdAt', 'desc'));
  }, [db]);

  const { data: tournaments, loading } = useCollection(tourneyQuery)

  const handleRegister = (tournamentName: string) => {
    toast({
      title: "Registration Initialized",
      description: `Tactical interface for ${tournamentName} is loading...`,
    })
  }

  const handleDelete = (id: string) => {
    const docRef = doc(db, 'tournaments', id);
    deleteDoc(docRef)
      .then(() => {
        toast({ title: "Tournament Removed" });
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: docRef.path,
          operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  }

  const fallbackTournaments = [
    { game: "Valorant", name: "Seawoods Scrims #24", pool: "₹10,000", date: "Sun, 24th March" },
    { game: "EA FC 24", name: "Elite 1v1 Cup", pool: "₹5,000", date: "Sat, 30th March" },
    { game: "BGMI", name: "Cafe Conquest", pool: "₹15,000", date: "Sun, 7th April" },
    { game: "CS2", name: "Night Raid Pro", pool: "₹8,000", date: "Sat, 13th April" },
  ]

  const displayTournaments = tournaments.length > 0 ? tournaments : fallbackTournaments;

  return (
    <section id="tournaments" className="py-24 px-6 border-y border-white/5 bg-gradient-to-b from-transparent to-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="font-headline text-5xl font-bold uppercase mb-6">LIVE <span className="text-primary">EVENTS</span></h2>
            <p className="text-muted-foreground text-lg">Weekly LAN tournaments, pro qualifiers, and community meetups. Navi Mumbai's competitive pulse starts here.</p>
          </div>
          <Button 
            onClick={() => toast({ title: "Brackets loading..." })}
            className="bg-primary hover:neon-glow h-14 px-8 rounded-xl font-headline uppercase tracking-widest text-sm"
          >
            View All Brackets
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayTournaments.map((ev: any, i) => (
            <div key={i} className="group p-6 rounded-2xl glassmorphism border-white/10 hover:border-primary/50 transition-all duration-300 flex flex-col h-full relative">
              {profile?.role === 'admin' && ev.id && (
                <button onClick={() => handleDelete(ev.id)} className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-destructive transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <div className="flex justify-between items-start mb-6">
                <div className="p-2 rounded-lg bg-white/5">
                  <Trophy className="w-5 h-5 text-primary" />
                </div>
                <span className="text-[10px] font-headline font-bold uppercase tracking-[0.2em] text-primary">Incoming</span>
              </div>
              <h4 className="font-headline font-bold mb-1">{ev.name}</h4>
              <p className="text-xs text-muted-foreground mb-4 uppercase tracking-widest">{ev.game}</p>
              
              <div className="flex items-end justify-between mt-auto mb-4">
                <div className="text-lg font-headline font-bold text-white">{ev.pool}</div>
                <div className="text-[10px] text-muted-foreground uppercase">{ev.date}</div>
              </div>

              <Button 
                variant="outline" 
                size="sm" 
                className="w-full border-primary/20 hover:border-primary hover:bg-primary/10 font-headline text-[10px] uppercase tracking-widest"
                onClick={() => handleRegister(ev.name)}
              >
                Join Bracket
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
