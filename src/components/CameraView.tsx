/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from 'react';
import { Camera, RefreshCw, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CameraViewProps {
  onCapture: (blob: string) => void;
  onClose: () => void;
}

export default function CameraView({ onCapture, onClose }: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    async function startCamera() {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' },
          audio: false 
        });
        setStream(s);
        if (videoRef.current) {
          videoRef.current.srcObject = s;
        }
        setIsReady(true);
      } catch (err) {
        console.error("Camera access denied:", err);
        alert("Camera access is required for this feature.");
      }
    }
    startCamera();
    return () => {
      stream?.getTracks().forEach(t => t.stop());
    };
  }, []);

  const capture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        onCapture(dataUrl);
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex flex-col"
    >
      <div className="relative flex-1 overflow-hidden">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Guided Overlay SVG */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg className="w-[80%] h-[70%] opacity-40" viewBox="0 0 100 100">
            <rect x="10" y="10" width="80" height="80" fill="none" stroke="#FFFFFF" strokeWidth="0.5" strokeDasharray="5,5"/>
            {/* Silhouette Outline */}
            <path 
              d="M50 20 C60 20 70 30 70 50 C70 70 60 80 50 80 C40 80 30 70 30 50 C30 30 40 20 50 20" 
              fill="none" 
              stroke="#FFFFFF" 
              strokeWidth="1"
            />
            <text x="50" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="4" className="uppercase tracking-widest">
              Center Object Here
            </text>
          </svg>
        </div>

        {/* Controls Overlay */}
        <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
          <button onClick={onClose} className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white">
            <X size={24} />
          </button>
          <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-white text-xs tracking-widest uppercase">
            Guided Capture
          </div>
        </div>
      </div>

      <div className="h-40 bg-zinc-900 flex items-center justify-center gap-12">
        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
           <RefreshCw className="text-white/40" size={20} />
        </div>
        
        <button 
          onClick={capture}
          disabled={!isReady}
          className="w-20 h-20 rounded-full bg-white flex items-center justify-center active:scale-95 transition-transform"
        >
          <div className="w-16 h-16 rounded-full border-2 border-black" />
        </button>

        <div className="w-12 h-12 rounded-full border border-white/20" />
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </motion.div>
  );
}
