/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Camera, BookOpen, Plus, LayoutGrid, Award, ShieldCheck, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import CameraView from './components/CameraView';
import BrandingStudio from './components/BrandingStudio';
import PortfolioGallery from './components/PortfolioGallery';
import { ProductDetails } from './constants';

export default function App() {
  const [view, setView] = useState<'gallery' | 'camera' | 'branding'>('gallery');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [portfolio, setPortfolio] = useState<ProductDetails[]>([]);

  // Load portfolio from storage
  useEffect(() => {
    const saved = localStorage.getItem('shilpa-kala-portfolio');
    if (saved) {
      try {
        setPortfolio(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load portfolio", e);
      }
    }
  }, []);

  const saveToPortfolio = (product: ProductDetails) => {
    const updated = [product, ...portfolio];
    setPortfolio(updated);
    localStorage.setItem('shilpa-kala-portfolio', JSON.stringify(updated));
    setView('gallery');
  };

  const deleteFromPortfolio = (id: string) => {
    const updated = portfolio.filter(p => p.id !== id);
    setPortfolio(updated);
    localStorage.setItem('shilpa-kala-portfolio', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-[#f5f5f0]">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-40 bg-[#f5f5f0]/80 backdrop-blur-xl border-b border-[#5A5A40]/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#5A5A40] flex items-center justify-center text-white font-serif text-lg">SK</div>
            <div>
              <h1 className="text-xl font-serif font-bold tracking-tight">Shilpa-Kala</h1>
              <div className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-[#5A5A40] font-semibold opacity-60">
                 <MapPin size={10} /> Channapatna
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-medium text-zinc-500">
            <button onClick={() => setView('gallery')} className={`${view === 'gallery' ? 'text-[#5A5A40]' : ''} hover:text-[#5A5A40] transition-colors`}>Portfolio</button>
            <button className="hover:text-[#5A5A40] transition-colors">Digital Literacy</button>
            <button className="hover:text-[#5A5A40] transition-colors">Marketplace</button>
          </div>

          <button 
            onClick={() => setView('camera')}
            className="flex items-center gap-2 bg-[#5A5A40] text-white px-5 py-2.5 rounded-full text-xs uppercase tracking-widest hover:opacity-90 transition-all font-medium shadow-lg shadow-[#5A5A40]/20"
          >
            <Plus size={16} /> New Capture
          </button>
        </div>
      </nav>

      {/* Hero Section (only on gallery) */}
      {view === 'gallery' && (
        <section className="bg-[#141414] text-white py-24 px-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
             <svg className="w-full h-full" viewBox="0 0 100 100">
                <path d="M50 0 L100 100 L0 100 Z" fill="#5A5A40" />
             </svg>
          </div>
          
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#5A5A40]/20 text-[#5A5A40] text-[10px] uppercase tracking-widest font-bold border border-[#5A5A40]/30 underline decoration-1 underline-offset-4">
                <Award size={14} /> Heritage Artisan Tool
              </div>
              <h2 className="text-5xl md:text-7xl font-serif leading-[1.1] tracking-tight">
                From Local Skills to <span className="text-[#F27D26] italic">Global Pride</span>
              </h2>
              <p className="text-zinc-400 text-lg max-w-xl font-light">
                Professionalize your craft. Shilpa-Kala helps you capture your woodwork with guided technology and heritage branding, ensuring your work commands the premium it deserves.
              </p>
              
              <div className="flex gap-4 pt-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                    <ShieldCheck size={16} className="text-[#5A5A40]" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500">Karnataka Govt. Heritage Seal</span>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="aspect-[4/5] bg-zinc-800 rounded-3xl overflow-hidden border border-white/10">
                   <img src="https://picsum.photos/seed/wood1/800/1000" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-square bg-zinc-800 rounded-3xl overflow-hidden border border-white/10">
                   <img src="https://picsum.photos/seed/wood2/800/800" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="space-y-4">
                 <div className="aspect-square bg-[#5A5A40]/10 rounded-3xl border border-[#5A5A40]/20 flex flex-col items-center justify-center text-center p-6">
                    <LayoutGrid size={32} className="text-[#5A5A40] mb-4" />
                    <p className="text-3xl font-serif">{portfolio.length}</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">Products Branded</p>
                 </div>
                 <div className="aspect-[4/5] bg-zinc-800 rounded-3xl overflow-hidden border border-white/10">
                   <img src="https://picsum.photos/seed/wood3/800/1000" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 py-16">
        {view === 'gallery' && (
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#5A5A40]/10 pb-8">
              <div>
                <h3 className="text-3xl font-serif text-[#141414]">Artisan Portfolio</h3>
                <p className="text-sm text-zinc-500 mt-2">Manage your luxury-ready handicrafts</p>
              </div>
              
              <div className="flex bg-white rounded-full p-1 border border-zinc-200 shadow-sm">
                 <button className="px-6 py-2 rounded-full bg-[#5A5A40] text-white text-[10px] uppercase tracking-widest font-semibold flex items-center gap-2">
                    <BookOpen size={14} /> Catalog View
                 </button>
                 <button className="px-6 py-2 rounded-full text-zinc-400 text-[10px] uppercase tracking-widest font-semibold">
                    Grid View
                 </button>
              </div>
            </div>

            <PortfolioGallery products={portfolio} onDelete={deleteFromPortfolio} />
          </div>
        )}
      </main>

      {/* Overlays */}
      <AnimatePresence>
        {view === 'camera' && (
          <CameraView 
            onCapture={(img) => {
              setCapturedImage(img);
              setView('branding');
            }}
            onClose={() => setView('gallery')}
          />
        )}
        
        {view === 'branding' && capturedImage && (
          <BrandingStudio 
            image={capturedImage}
            onSave={saveToPortfolio}
            onCancel={() => setView('gallery')}
          />
        )}
      </AnimatePresence>

      <footer className="bg-white border-t border-zinc-200 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-[#5A5A40]/10 flex items-center justify-center text-[#5A5A40] font-serif text-sm">SK</div>
            <p className="text-xs text-zinc-500">© 2026 Shilpa-Kala Artisan Assistant. Supporting Karnataka Handicrafts.</p>
          </div>
          <div className="flex gap-6 text-[10px] uppercase tracking-widest font-semibold text-zinc-400">
             <a href="#" className="hover:text-[#5A5A40]">Digital Literacy</a>
             <a href="#" className="hover:text-[#5A5A40]">Privacy Policy</a>
             <a href="#" className="hover:text-[#5A5A40]">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
