/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Check, X, Tag, User, Trees as Tree, Sparkles, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { suggestProductCopy, checkPhotoQuality } from '../services/geminiService';
import { ProductDetails } from '../constants';

interface BrandingStudioProps {
  image: string;
  onSave: (finalData: ProductDetails) => void;
  onCancel: () => void;
}

export default function BrandingStudio({ image, onSave, onCancel }: BrandingStudioProps) {
  const [name, setName] = useState('');
  const [woodType, setWoodType] = useState('Channapatna Wood');
  const [price, setPrice] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [aiData, setAiData] = useState<{ 
    title?: string; 
    description?: string; 
    score?: number; 
    lighting?: string;
    composition?: string;
    tip?: string 
  } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    async function runAi() {
      const copy = await suggestProductCopy(image);
      const quality = await checkPhotoQuality(image);
      setAiData({ ...copy, ...quality });
    }
    runAi();
  }, [image]);

  const processAndSave = async () => {
    setIsProcessing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.src = image;
    await img.decode();

    canvas.width = img.width;
    canvas.height = img.height;

    // 1. Draw base image
    ctx.drawImage(img, 0, 0);

    // 2. Add Professional Overlay Gradient (bottom fade)
    const grad = ctx.createLinearGradient(0, canvas.height * 0.7, 0, canvas.height);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.8)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, canvas.height * 0.7, canvas.width, canvas.height * 0.3);

    // 3. Add "Handmade in Karnataka" Heritage Label
    // Simulating the logo with drawing
    const padding = canvas.width * 0.05;
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(padding + 30, canvas.height - padding - 30, 25, 0, Math.PI * 2);
    ctx.stroke();
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px serif';
    ctx.textAlign = 'left';
    ctx.fillText('SHILPA-KALA', padding + 70, canvas.height - padding - 40);
    ctx.font = '16px sans-serif';
    ctx.fillText('HANDMADE IN KARNATAKA', padding + 70, canvas.height - padding - 20);

    // 4. Add Product Details (Price Tag)
    ctx.textAlign = 'right';
    ctx.font = 'bold 28px serif';
    ctx.fillText(name || 'Artisan Work', canvas.width - padding, canvas.height - padding - 60);
    ctx.font = '20px sans-serif';
    ctx.fillText(woodType, canvas.width - padding, canvas.height - padding - 35);
    if (price) {
      ctx.fillStyle = '#F27D26'; // Brand accent
      ctx.font = 'bold 24px monospace';
      ctx.fillText(`₹ ${price}`, canvas.width - padding, canvas.height - padding - 10);
    }

    const finalImage = canvas.toDataURL('image/jpeg', 0.95);
    onSave({
      id: Date.now().toString(),
      name: name || 'Unnamed Artisan',
      woodType,
      price,
      image: finalImage,
      timestamp: Date.now(),
      aiSuggestedTitle: aiData?.title
    });
    setIsProcessing(false);
  };

  return (
    <div className="fixed inset-0 bg-[#f5f5f0] z-50 flex flex-col md:flex-row overflow-auto">
      {/* Sidebar Controls */}
      <div className="w-full md:w-96 bg-white p-8 flex flex-col border-r border-[#5A5A40]/10 shrink-0">
        <header className="mb-8">
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#5A5A40] mb-2 font-semibold">Branding Suite</div>
          <h2 className="text-3xl font-serif text-[#141414]">Professionalize</h2>
        </header>

        <div className="space-y-6 flex-1">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <User size={14} /> Artisan Name
            </label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Master Ramaiah"
              className="w-full border-b border-zinc-200 py-2 focus:border-[#5A5A40] outline-none transition-colors font-serif"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <Tree size={14} /> Wood Type
            </label>
            <select 
              value={woodType}
              onChange={(e) => setWoodType(e.target.value)}
              className="w-full border-b border-zinc-200 py-2 focus:border-[#5A5A40] outline-none bg-transparent"
            >
              <option>Channapatna Wood</option>
              <option>Rosewood</option>
              <option>Sandalwood</option>
              <option>Kinnala Traditional</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <Tag size={14} /> Catalog Price (₹)
            </label>
            <input 
              type="number" 
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0.00"
              className="w-full border-b border-zinc-200 py-2 focus:border-[#5A5A40] outline-none font-mono"
            />
          </div>

          {/* AI Insights */}
          <AnimatePresence>
            {aiData && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#5A5A40]/5 p-4 rounded-xl space-y-3"
              >
                <div className="flex items-center gap-2 text-[#5A5A40] font-semibold text-xs uppercase tracking-tighter">
                  <Sparkles size={14} /> GenAI Insights
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-zinc-500 uppercase">Quality Score</span>
                  <span className={`text-sm font-bold ${aiData.score && aiData.score > 80 ? 'text-green-600' : 'text-orange-500'}`}>
                    {aiData.score}%
                  </span>
                </div>
                
                {aiData.lighting && (
                  <div className="space-y-1">
                    <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Lighting</p>
                    <p className="text-[10px] text-zinc-600 leading-relaxed">{aiData.lighting}</p>
                  </div>
                )}

                {aiData.composition && (
                  <div className="space-y-1">
                    <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold">Composition</p>
                    <p className="text-[10px] text-zinc-600 leading-relaxed">{aiData.composition}</p>
                  </div>
                )}

                {aiData.tip && (
                  <div className="pt-2 border-t border-[#5A5A40]/10">
                    <p className="text-[10px] italic text-[#5A5A40] border-l-2 border-[#5A5A40]/20 pl-2">
                       {aiData.tip}
                    </p>
                  </div>
                )}
                {aiData.title && (
                  <div className="pt-2 border-t border-[#5A5A40]/10">
                    <p className="text-[10px] text-zinc-400 mb-1 uppercase tracking-wider">Suggested Catalog Title</p>
                    <p className="text-xs font-serif italic text-zinc-700">"{aiData.title}"</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-8 flex gap-3">
          <button 
            onClick={onCancel}
            className="flex-1 py-4 border border-zinc-200 rounded-full text-xs uppercase tracking-widest hover:bg-zinc-50 transition-colors"
          >
            Discard
          </button>
          <button 
            onClick={processAndSave}
            disabled={isProcessing}
            className="flex-1 py-4 bg-[#5A5A40] text-white rounded-full text-xs uppercase tracking-widest hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isProcessing ? 'Styling...' : <><Check size={14} /> Brand Photo</>}
          </button>
        </div>
      </div>

      {/* Main Preview Area */}
      <div className="flex-1 bg-zinc-100 flex items-center justify-center p-4 md:p-12">
        <div className="relative max-w-full max-h-full aspect-[4/3] bg-black shadow-2xl rounded-lg overflow-hidden group">
          <img 
            src={image} 
            className="w-full h-full object-contain"
            alt="Captured product"
          />
          <div className="absolute inset-0 border-8 border-white/5 pointer-events-none" />
          
          {/* Real-time Preview Overlay Simulation */}
          <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end text-white pointer-events-none drop-shadow-lg">
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center font-serif">SK</div>
               <div>
                  <p className="text-lg font-serif">SHILPA-KALA</p>
                  <p className="text-[10px] tracking-widest uppercase opacity-80">Handmade in Karnataka</p>
               </div>
             </div>
             <div className="text-right">
                <p className="text-xl font-serif">{name || 'Artisan Work'}</p>
                <p className="text-[10px] opacity-70 mb-1">{woodType}</p>
                {price && <p className="text-lg font-mono text-[#F27D26]">₹{price}</p>}
             </div>
          </div>
        </div>
        
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}
