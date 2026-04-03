import React from 'react';
import { Play } from 'lucide-react';
import Link from 'next/link';

interface ArticleCardProps {
  article: {
    title: string;
    slug: string;
    category: string;
    mainImage: string;
    videoUrl?: string;
    publishedAt: string;
    isBreaking?: boolean;
  };
  size?: 'small' | 'medium' | 'large';
}

export const ArticleCard = ({ article, size = 'medium' }: ArticleCardProps) => {
  const isLarge = size === 'large';
  const isSmall = size === 'small';

  return (
    <Link href={`/article/${article.slug}`} className="block h-full">
      <article className={`group relative overflow-hidden bg-white border border-gray-100 h-full flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl ${isSmall ? 'flex-row gap-4' : ''}`}>
        <div className={`relative ${isLarge ? 'h-64 md:h-96' : isSmall ? 'w-32 h-24 flex-shrink-0' : 'h-48'} overflow-hidden`}>
          <img 
            src={article.mainImage} 
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {article.videoUrl && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
              <div className="bg-white/90 p-3 rounded-full text-brand-red shadow-lg">
                <Play size={24} fill="currentColor" />
              </div>
            </div>
          )}
          {article.category && !isSmall && (
            <div className="absolute top-4 left-4">
              <span className="bg-brand-blue text-white text-[10px] md:text-xs font-black px-2 py-1 uppercase tracking-tight">
                {article.category}
              </span>
            </div>
          )}
        </div>

        <div className={`flex-1 p-4 flex flex-col ${isSmall ? 'justify-center p-0 pr-2' : ''}`}>
          <div className="flex items-center gap-2 mb-2">
            {article.isBreaking && (
              <span className="text-brand-red text-[10px] font-black uppercase tracking-tighter animate-pulse">
                URGENTE
              </span>
            )}
            {isSmall && article.category && (
              <span className="text-brand-blue text-[10px] font-black uppercase tracking-tighter">
                {article.category}
              </span>
            )}
            <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
              {new Date(article.publishedAt).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' })}
            </span>
          </div>

          <h3 className={`font-black text-black uppercase leading-none tracking-tighter group-hover:text-brand-red transition-colors ${isLarge ? 'text-2xl md:text-4xl' : isSmall ? 'text-sm' : 'text-lg'}`}>
            {article.title}
          </h3>
          
          {isLarge && (
            <p className="mt-4 text-gray-600 font-medium line-clamp-2 md:text-lg">
              Recebemos novas informações sobre o ocorrido na região. Clique para ler a matéria completa e ver as imagens exclusivas.
            </p>
          )}
          
          {!isSmall && (
            <div className="mt-auto pt-4 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center text-[8px] text-white font-black overflow-hidden">
                ZSU
              </div>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Zona Sul Urgente</span>
            </div>
          )}
        </div>
      </article>
    </Link>
  );
};
