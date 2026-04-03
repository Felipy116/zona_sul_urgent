"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

interface BreakingTickerProps {
  items: string[];
}

export const BreakingTicker = ({ items }: BreakingTickerProps) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="bg-black text-white h-10 flex items-center overflow-hidden border-b-4 border-brand-yellow relative z-40">
      <div className="bg-brand-red px-4 h-full flex items-center gap-2 whitespace-nowrap z-10 font-black">
        <AlertTriangle size={18} className="text-brand-yellow animate-pulse" />
        <span className="uppercase tracking-tighter text-sm md:text-base">Urgente</span>
      </div>
      
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-12 whitespace-nowrap px-8"
        >
          {items.concat(items).map((item, index) => (
            <span key={index} className="text-sm md:text-base font-bold uppercase flex items-center gap-2 italic">
              <span className="text-brand-yellow">•</span> {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
