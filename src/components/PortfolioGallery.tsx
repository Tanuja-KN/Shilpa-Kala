/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Share2, Download, Trash2, Calendar, IndianRupee, Instagram, Link as LinkIcon, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProductDetails } from '../constants';

interface PortfolioGalleryProps {
  products: ProductDetails[];
  onDelete: (id: string) => void;
}

export default function PortfolioGallery({ products, onDelete }: PortfolioGalleryProps) {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center px-6">
        <div className="w-20 h-20 rounded-full bg-[#5A5A40]/5 flex items-center justify-center mb-6">
          <Calendar className="text-[#5A5A40]/20" size={32} />
        </div>
        <h3 className="text-xl font-serif text-[#141414] mb-2">No Professional Photos Yet</h3>
        <p className="text-sm text-zinc-500 max-w-xs">Start capturing your work to build a global luxury portfolio.</p>
      </div>
    );
  }

  const copyToClipboard = (product: ProductDetails) => {
    const text = `*${product.aiSuggestedTitle || product.name}*\nMaterial: ${product.woodType}\nPrice: ₹${product.price}\n\nHandcrafted Heritage by Shilpa-Kala`;
    navigator.clipboard.writeText(text);
    setCopiedId(product.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const shareProduct = async (product: ProductDetails) => {
    const text = `Check out my latest handcrafted work: ${product.aiSuggestedTitle || product.name}. Made with ${product.woodType}. Price: ₹${product.price}`;
    
    // Try native sharing first (best for Instagram/WhatsApp on mobile)
    if (navigator.share) {
      try {
        // Convert data URL to file for sharing if possible
        const response = await fetch(product.image);
        const blob = await response.blob();
        const file = new File([blob], `${product.name.replace(/\s+/g, '_')}.jpg`, { type: 'image/jpeg' });

        await navigator.share({
          files: [file],
          title: 'Shilpa-Kala Artisan Showcase',
          text: text,
        });
        return;
      } catch (err) {
        console.log('Native share failed or cancelled', err);
      }
    }

    // Fallback to WhatsApp
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`);
  };

  const shareOnInstagram = () => {
    // Instagram doesn't have a direct share URL for content from browser, 
    // best approach is redirecting to Instagram or suggesting download.
    // For now, we'll open Instagram and suggest they post their branded photo.
    alert("To share on Instagram: Download the photo first, then open Instagram to post it as a story or post.");
    window.open('https://www.instagram.com/');
  };

  const downloadImage = (base64: string, name: string) => {
    const link = document.createElement('a');
    link.href = base64;
    link.download = `${name.replace(/\s+/g, '_')}_branded.jpg`;
    link.click();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product, idx) => (
        <motion.div 
          key={product.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="group"
        >
          <div className="relative aspect-[4/3] bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
            />
            
            {/* Hover Actions */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <button 
                onClick={() => downloadImage(product.image, product.name)}
                className="w-10 h-10 rounded-full bg-white text-[#141414] flex items-center justify-center hover:scale-110 transition-transform"
                title="Download"
              >
                <Download size={18} />
              </button>
              <button 
                onClick={() => shareProduct(product)}
                className="w-10 h-10 rounded-full bg-[#5A5A40] text-white flex items-center justify-center hover:scale-110 transition-transform"
                title="Smart Share"
              >
                <Share2 size={18} />
              </button>
              <button 
                onClick={() => shareOnInstagram()}
                className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 text-white flex items-center justify-center hover:scale-110 transition-transform"
                title="Share to Instagram"
              >
                <Instagram size={18} />
              </button>
              <button 
                onClick={() => copyToClipboard(product)}
                className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center hover:scale-110 transition-transform relative"
                title="Copy Details"
              >
                {copiedId === product.id ? <Check size={18} /> : <LinkIcon size={18} />}
                <AnimatePresence>
                  {copiedId === product.id && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute -top-10 bg-zinc-900 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap"
                    >
                      Copied!
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>

            {/* Price Badge */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 text-[#141414] font-mono text-xs font-bold">
              <IndianRupee size={10} /> {product.price}
            </div>
          </div>
          
          <div className="mt-4 flex justify-between items-start">
            <div>
              <h4 className="font-serif text-lg text-[#141414] leading-tight group-hover:text-[#5A5A40] transition-colors">
                {product.aiSuggestedTitle || product.name}
              </h4>
              <p className="text-[10px] uppercase tracking-widest text-zinc-400 mt-1">
                {product.woodType} • {new Date(product.timestamp).toLocaleDateString()}
              </p>
            </div>
            <button 
              onClick={() => onDelete(product.id)}
              className="p-2 text-zinc-300 hover:text-red-500 transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
