import React from 'react';
import { ArticleCard } from './ArticleCard';

interface NewsGridProps {
  articles: any[];
}

export const NewsGrid = ({ articles }: NewsGridProps) => {
  if (!articles || articles.length === 0) return null;

  const mainArticle = articles[0];
  const sideArticles = articles.slice(1, 4);
  const remainingArticles = articles.slice(4);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Featured Article */}
        <div className="lg:col-span-2">
          <ArticleCard article={mainArticle} size="large" />
        </div>

        {/* Side Smaller Articles */}
        <div className="flex flex-col gap-6">
          <div className="border-b-4 border-black pb-2 mb-4">
            <h2 className="text-xl font-black uppercase tracking-tighter">Mais Recentes</h2>
          </div>
          {sideArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} size="small" />
          ))}
        </div>
      </div>

      {/* Grid for remaining articles if any */}
      {remainingArticles.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {remainingArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} size="medium" />
          ))}
        </div>
      )}
    </div>
  );
};
