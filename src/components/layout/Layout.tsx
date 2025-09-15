// pages/_default/PageShell.tsx (Avec React Router v6)
import React from 'react';

import '../../index.css';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';
import BottomNav from './BottomNav';




export function Layout({ 
  children, 
}: { 
  children: React.ReactNode; 
}) {
 
  // Côté client, on utilise React Router
  return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
          <ScrollToTop />

        <Header />
        <main className="flex-1">
          {children}
        </main>
                   <BottomNav />

        <Footer />
      </div>
  );
}