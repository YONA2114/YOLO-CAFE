'use client';

import React, { useEffect, useState } from 'react';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { firebaseConfig } from './config';
import { FirebaseProvider } from './provider';

export const FirebaseClientProvider = ({ children }: { children: React.ReactNode }) => {
  const [firebase, setFirebase] = useState<{ app: any; db: any } | null>(null);

  useEffect(() => {
    try {
      // Initialize without Auth to avoid API key errors if not configured
      const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
      const db = getFirestore(app);
      setFirebase({ app, db });
    } catch (error) {
      console.error("Firebase initialization failed", error);
    }
  }, []);

  if (!firebase) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-primary"></div>
    </div>
  );

  return (
    <FirebaseProvider app={firebase.app} db={firebase.db}>
      {children}
    </FirebaseProvider>
  );
};
