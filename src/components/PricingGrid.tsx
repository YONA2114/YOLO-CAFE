'use client';

import { Button } from "@/components/ui/button"
import { Check, Zap, Trash2 } from "lucide-react"
import { useFirestore, useCollection, useUser } from "@/firebase"
import { collection, query, orderBy, deleteDoc, doc } from "firebase/firestore"
import { useToast } from "@/hooks/use-toast"

export function PricingGrid() {
  const db = useFirestore()
  const { profile } = useUser()
  const { toast } = useToast()
  
  const plansQuery = query(collection(db, 'pricing_plans'), orderBy('createdAt', 'asc'))
  const { data: dbPlans } = useCollection(plansQuery)

  const handleClaimPlan = () => {
    window.open("https://www.district.in/events/yolo-esports-cafe-navi-mumbai-2025-buy-tickets", "_blank")
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'pricing_plans', id))
      toast({ title: "Plan Removed" })
    } catch (e) {
      toast({ variant: "destructive", title: "Error deleting plan" })
    }
  }

  const staticPlans = [
    {
      name: "Hourly Session",
      price: "₹150",
      period: "/ hour",
      features: ["360Hz Pro Rig", "Any Game Access", "Soft Drink Included", "Standard Peripheral Kit"],
      highlight: false
    },
    {
      name: "Night Pass",
      price: "₹600",
      period: "/ 10pm - 8am",
      features: ["Full Night Access", "Unlimited Rig Swap", "Energy Drink (RedBull)", "Exclusive PS5 Access", "Dedicated Support"],
      highlight: true
    },
    {
      name: "VIP Lounge",
      price: "₹250",
      period: "/ hour",
      features: ["Private Gaming Booth", "PS5 & PC Dual Setup", "Premium Snacks Menu", "Personal AC Vent"],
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayPlans.map((plan: any, i) => (
            <div 
              key={i} 
              className={`relative p-8 rounded-3xl border transition-all duration-500 flex flex-col ${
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
                  <span className="text-[10px] font-headline font-bold uppercase tracking-widest">Most Popular</span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="font-headline text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-headline font-bold">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">{plan.period}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8 flex-1">
                {(plan.features || []).map((feature: string, j: number) => (
                  <div key={j} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground font-body">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                onClick={handleClaimPlan}
                className={`w-full h-12 rounded-xl font-headline uppercase tracking-widest text-xs transition-all duration-300 ${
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
