'use client';

import { useState } from 'react';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export function AdminDashboard() {
  const db = useFirestore();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);

  // Form states
  const [newTournament, setNewTournament] = useState({ name: '', game: '', pool: '', date: '' });
  const [newPlan, setNewPlan] = useState({ name: '', price: '', period: '' });

  const handleAddTournament = () => {
    const colRef = collection(db, 'tournaments');
    const data = {
      ...newTournament,
      createdAt: serverTimestamp()
    };

    addDoc(colRef, data)
      .then(() => {
        toast({ title: "Tournament Added", description: "Live events list updated." });
        setNewTournament({ name: '', game: '', pool: '', date: '' });
        setIsAdding(false);
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: colRef.path,
          operation: 'create',
          requestResourceData: data,
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  };

  const handleAddPlan = () => {
    const colRef = collection(db, 'pricing_plans');
    const data = {
      ...newPlan,
      features: [],
      createdAt: serverTimestamp()
    };

    addDoc(colRef, data)
      .then(() => {
        toast({ title: "Plan Added", description: "Pricing grid updated." });
        setNewPlan({ name: '', price: '', period: '' });
        setIsAdding(false);
      })
      .catch(async (err) => {
        const permissionError = new FirestorePermissionError({
          path: colRef.path,
          operation: 'create',
          requestResourceData: data,
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  };

  return (
    <div className="bg-primary/10 border-y border-primary/20 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-headline text-3xl font-bold uppercase tracking-tight">ADMIN <span className="text-primary">OVERRIDE</span></h2>
            <p className="text-muted-foreground text-sm">Real-time management of arena events and economy.</p>
          </div>
          <Button onClick={() => setIsAdding(!isAdding)} variant="outline" className="border-primary/40 hover:bg-primary/10">
            {isAdding ? <X /> : <Plus />} {isAdding ? 'Close Portal' : 'Add New Entry'}
          </Button>
        </div>

        {isAdding && (
          <Card className="mb-12 p-8 glassmorphism border-primary/30 animate-in fade-in slide-in-from-top-4">
            <Tabs defaultValue="tournament">
              <TabsList className="bg-black/40 border border-white/10 mb-6">
                <TabsTrigger value="tournament" className="uppercase font-headline text-xs tracking-widest">Tournament</TabsTrigger>
                <TabsTrigger value="pricing" className="uppercase font-headline text-xs tracking-widest">Pricing Plan</TabsTrigger>
              </TabsList>

              <TabsContent value="tournament" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Input placeholder="Event Name" value={newTournament.name} onChange={e => setNewTournament({...newTournament, name: e.target.value})} className="bg-black/20 border-white/10" />
                  <Input placeholder="Game" value={newTournament.game} onChange={e => setNewTournament({...newTournament, game: e.target.value})} className="bg-black/20 border-white/10" />
                  <Input placeholder="Prize Pool" value={newTournament.pool} onChange={e => setNewTournament({...newTournament, pool: e.target.value})} className="bg-black/20 border-white/10" />
                  <Input placeholder="Date (e.g. 24th March)" value={newTournament.date} onChange={e => setNewTournament({...newTournament, date: e.target.value})} className="bg-black/20 border-white/10" />
                </div>
                <Button onClick={handleAddTournament} className="w-full bg-primary uppercase font-headline">Deploy Live Event</Button>
              </TabsContent>

              <TabsContent value="pricing" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input placeholder="Plan Name" value={newPlan.name} onChange={e => setNewPlan({...newPlan, name: e.target.value})} className="bg-black/20 border-white/10" />
                  <Input placeholder="Price (e.g. ₹150)" value={newPlan.price} onChange={e => setNewPlan({...newPlan, price: e.target.value})} className="bg-black/20 border-white/10" />
                  <Input placeholder="Period (e.g. / hour)" value={newPlan.period} onChange={e => setNewPlan({...newPlan, period: e.target.value})} className="bg-black/20 border-white/10" />
                </div>
                <Button onClick={handleAddPlan} className="w-full bg-secondary text-background uppercase font-headline">Update Economy</Button>
              </TabsContent>
            </Tabs>
          </Card>
        )}
      </div>
    </div>
  );
}
