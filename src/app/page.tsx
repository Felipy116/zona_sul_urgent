import { BreakingTicker } from "@/components/news/BreakingTicker";
import { NewsGrid } from "@/components/news/NewsGrid";
import { Sidebar } from "@/components/news/Sidebar";
import { ArticleCard } from "@/components/news/ArticleCard";
import { MOCK_ARTICLES, MOCK_TICKER } from "@/lib/mock-data";

export default function Home() {
  const breakingNews = MOCK_ARTICLES.filter(a => a.isBreaking);
  const trendingNews = MOCK_ARTICLES.slice(0, 5);
  const latestUpdates = MOCK_ARTICLES.slice(0, 6);

  return (
    <div className="flex flex-col">
      <BreakingTicker items={MOCK_TICKER} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-12">
          {/* Main Content Area */}
          <div className="xl:col-span-3">
            <NewsGrid articles={MOCK_ARTICLES} />
            
            {/* Category Sections */}
            <div className="mt-16 flex flex-col gap-16">
              <CategorySection title="Segurança" articles={MOCK_ARTICLES.filter(a => a.category === 'SEGURANÇA')} color="brand-red" />
              <CategorySection title="Trânsito" articles={MOCK_ARTICLES.filter(a => a.category === 'TRÂNSITO')} color="brand-blue" />
            </div>
          </div>

          {/* Desktop Sidebar */}
          <div className="hidden xl:block">
            <Sidebar trending={trendingNews} latest={latestUpdates} />
          </div>
        </div>
      </div>
    </div>
  );
}

function CategorySection({ title, articles, color }: { title: string, articles: any[], color: string }) {
  if (articles.length === 0) return null;

  return (
    <section>
      <div className={`border-l-8 border-${color} pl-4 mb-8 flex justify-between items-end`}>
        <h2 className="text-3xl font-black uppercase tracking-tighter">{title}</h2>
        <a href="#" className="text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-brand-red">Ver Tudo</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.slice(0, 3).map((article) => (
          <ArticleCard key={article.slug} article={article} size="medium" />
        ))}
      </div>
    </section>
  );
}
