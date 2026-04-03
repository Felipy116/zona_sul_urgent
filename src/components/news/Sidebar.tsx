import React from 'react';
import { TrendingUp, Clock } from 'lucide-react';
import Link from 'next/link';

interface SidebarProps {
  trending: any[];
  latest: any[];
}

export const Sidebar = ({ trending, latest }: SidebarProps) => {
  return (
    <aside className="flex flex-col gap-8 h-full">
      {/* Trending / Most Read */}
      <section className="bg-gray-50 p-6 border-l-4 border-brand-red">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="text-brand-red" size={24} />
          <h2 className="text-xl font-black uppercase tracking-tighter">Mais Lidas</h2>
        </div>
        <div className="flex flex-col gap-6">
          {trending.map((item, index) => (
            <Link key={item.slug} href={`/article/${item.slug}`} className="flex gap-4 group cursor-pointer">
              <span className="text-4xl font-black text-gray-200 group-hover:text-brand-blue transition-colors leading-none">
                0{index + 1}
              </span>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-brand-blue uppercase mb-1">{item.category}</span>
                <h3 className="font-bold text-sm leading-tight group-hover:text-brand-red transition-colors line-clamp-2">
                  {item.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Updates / Rapidinho */}
      <section className="bg-black text-white p-6">
        <div className="flex items-center gap-2 mb-6 border-b border-gray-800 pb-2">
          <Clock className="text-brand-yellow" size={24} />
          <h2 className="text-xl font-black uppercase tracking-tighter">Plantão 24h</h2>
        </div>
        <div className="flex flex-col gap-4">
          {latest.map((item) => (
            <Link key={item.slug} href={`/article/${item.slug}`} className="border-b border-gray-800 pb-4 last:border-0 hover:bg-gray-900 transition-colors p-2 rounded transform hover:scale-102 block">
              <span className="text-[10px] font-black text-brand-yellow uppercase block mb-1">
                {new Date(item.publishedAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} • {item.category}
              </span>
              <p className="text-sm font-bold leading-tight line-clamp-2">
                {item.title}
              </p>
            </Link>
          ))}
        </div>
      </section>
      
      {/* Ad Placeholder */}
      <div className="w-full h-[250px] bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300 text-gray-400 font-bold uppercase text-xs">
        Espaço Publicitário
      </div>
    </aside>
  );
};
