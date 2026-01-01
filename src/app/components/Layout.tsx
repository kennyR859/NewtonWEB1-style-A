import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import ScrollToTop from './ScrollToTop';
import { Toaster } from 'sonner';

export function Layout() {
  return (
    <div className="flex flex-col min-h-screen font-body text-slate-700">
      <ScrollToTop />
      <Header />
      <main className="flex-grow pt-[72px]">
        <Outlet />
      </main>
      <Footer />
      <Toaster position="top-center" richColors />
    </div>
  );
}
