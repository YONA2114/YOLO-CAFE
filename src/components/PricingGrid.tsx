'use client';

import { Button } from "@/components/ui/button"
import { Check, Zap, Trash2 } from "lucide-react"
import { useFirestore, useCollection, useUser, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy, deleteDoc, doc } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export function PricingGrid() {
  const db = useFirestore()
  const { profile } = useUser()
  const { toast } = useToast()
  
  const plansQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'pricing_plans'), orderBy('createdAt', 'asc'));
  }, [db]);

  const { data: dbPlans } = useCollection(plansQuery)

  const handleClaimPlan = () => {
    window.open("https://www.district.in/events/yolo-esports-cafe-navi-mumbai-2025-buy-tickets", "_blank")
  }

  const handleDelete = (id: string) => {
    const docRef = doc(db, 'pricing_plans', id);
    deleteDoc(docRef)
      .then(() => {
        toast({ title: "Plan Removed" });
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: docRef.path,
          operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  }

  const staticPlans = [
    {
      name: "Gaming PC | 3 Hour Pass",
      price: "₹200",
      period: "/ 3 hours",
      features: ["Valid for 1 individual", "Access to 1 gaming PC", "360Hz AOC Monitor"],
      highlight: false
    },
    {
      name: "Gaming PC | 6 Hour Pass",
      price: "₹380",
      period: "/ 6 hours",
      features: ["Valid for 1 individual", "Access to 1 gaming PC", "Best for long sessions"],
      highlight: false
    },
    {
      name: "Full Day PC Pass",
      price: "₹600",
      period: "/ Full Day",
      features: ["Valid for 1 individual", "Access to 1 gaming PC", "Unlimited time session"],
      highlight: true
    },
    {
      name: "PS5 | 4 Controller",
      price: "₹250",
      period: "/ hour",
      features: ["Valid for 4 Individuals only", "Access to 4 controllers", "4K 120Hz display"],
      highlight: false
    }
  ]

  const displayPlans = dbPlans.length > 0 ? dbPlans : staticPlans;

  return (
    <section id="pricing" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">CYBER <span className="text-primary">PRICING</span></h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Elite gaming shouldn't cost a fortune. Choose your battle plan.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayPlans.map((plan: any, i) => (
            <div 
              key={i} 
              className={`relative p-6 rounded-3xl border transition-all duration-500 flex flex-col ${
                plan.highlight 
                  ? 'glassmorphism border-primary/50 neon-glow scale-105 z-10' 
                  : 'glassmorphism border-white/5 hover:border-primary/20'
              }`}
            >
              {profile?.role === 'admin' && plan.id && (
                <button onClick={() => handleDelete(plan.id)} className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-destructive transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary px-4 py-1 rounded-full flex items-center gap-2">
                  <Zap className="w-3 h-3 text-white fill-current" />
                  <span className="text-[10px] font-headline font-bold uppercase tracking-widest">Featured</span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="font-headline text-xl font-bold mb-2 leading-tight">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-headline font-bold">{plan.price}</span>
                  <span className="text-muted-foreground text-xs">{plan.period}</span>
                </div>
              </div>

              <div className="space-y-3 mb-8 flex-1">
                {(plan.features || []).map((feature: string, j: number) => (
                  <div key={j} className="flex items-start gap-2">
                    <div className="flex-shrink-0 w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                      <Check className="w-2.5 h-2.5 text-primary" />
                    </div>
                    <span className="text-xs text-muted-foreground font-body">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                onClick={handleClaimPlan}
                className={`w-full h-10 rounded-xl font-headline uppercase tracking-widest text-[10px] transition-all duration-300 ${
                plan.highlight 
                  ? 'bg-primary hover:bg-primary/90 text-white' 
                  : 'bg-white/5 hover:bg-white/10 text-white'
              }`}>
                Claim This Plan
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
