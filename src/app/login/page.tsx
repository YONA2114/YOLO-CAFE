'use client';

import { useState } from 'react';
import { useAuth, useUser } from '@/firebase';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Navigation } from '@/components/Navigation';
import { LogIn, LogOut, ShieldCheck, User } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const auth = useAuth();
  const { user, profile, loading } = useUser();
  const router = useRouter();

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login error", error);
    }
  };

  const handleLogout = () => signOut(auth);

  if (loading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
    </div>
  );

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-32 pb-24 px-6 flex items-center justify-center">
        <Card className="max-w-md w-full p-8 glassmorphism border-primary/20">
          <div className="text-center mb-8">
            <h1 className="font-headline text-3xl font-bold uppercase mb-2">NEURAL <span className="text-primary">ACCESS</span></h1>
            <p className="text-muted-foreground">Secure your spot in the YOLO network.</p>
          </div>

          {user ? (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                  {profile?.role === 'admin' ? <ShieldCheck /> : <User />}
                </div>
                <div>
                  <div className="font-bold">{user.displayName}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">{profile?.role || 'Customer'}</div>
                </div>
              </div>
              
              <Button onClick={() => router.push('/')} className="w-full bg-primary hover:neon-glow uppercase font-headline tracking-widest">
                Return to Arena
              </Button>
              
              <Button variant="ghost" onClick={handleLogout} className="w-full text-muted-foreground hover:text-white uppercase text-xs tracking-tighter">
                <LogOut className="w-4 h-4 mr-2" /> Disconnect
              </Button>
            </div>
          ) : (
            <Button onClick={handleLogin} className="w-full h-14 bg-primary hover:neon-glow rounded-xl font-headline tracking-widest uppercase flex items-center justify-center gap-3">
              <LogIn className="w-5 h-5" /> Sign in with Google
            </Button>
          )}
        </Card>
      </div>
    </main>
  );
}
