import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo = ({ className = "" }: BrandLogoProps) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
        <div className="absolute inset-0 bg-brand-blue rounded-full border-2 border-white shadow-lg"></div>
        <div className="z-10 flex flex-col items-center justify-center leading-none text-white font-black">
          <span className="text-[10px] md:text-xs">ZONA SUL</span>
          <div className="bg-brand-red px-1 py-0.5 mt-0.5">
            <span className="text-[10px] md:text-xs text-white">URGENTE</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <span className="font-black text-black text-lg md:text-2xl leading-none tracking-tighter">ZONA SUL</span>
        <span className="font-black text-brand-red text-lg md:text-2xl leading-none tracking-tighter">URGENTE</span>
      </div>
    </div>
  );
};
