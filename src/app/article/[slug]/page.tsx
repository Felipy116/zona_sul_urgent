import React from 'react';
import { notFound } from 'next/navigation';
import { MOCK_ARTICLES } from '@/lib/mock-data';
import { Clock, User, Share2, MessageCircle, ArrowLeft } from 'lucide-react';
import { ArticleCard } from '@/components/news/ArticleCard';
import Link from 'next/link';

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = MOCK_ARTICLES.find(a => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = MOCK_ARTICLES.filter(a => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="pb-16">
      {/* Ticker placeholder if needed or just breadcrumbs */}
      <div className="bg-gray-100 py-4 border-b border-gray-200 mb-8">
        <div className="container mx-auto px-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500">
          <Link href="/" className="hover:text-brand-red flex items-center gap-1">
            <ArrowLeft size={16} /> Home
          </Link>
          <span>/</span>
          <span className="text-brand-blue">{article.category}</span>
          <span>/</span>
          <span className="truncate max-w-[200px]">{article.title}</span>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-brand-blue text-white text-xs font-black px-3 py-1 uppercase tracking-tight">
                {article.category}
              </span>
              {article.isBreaking && (
                <span className="text-brand-red text-xs font-black uppercase tracking-tighter animate-pulse">
                  URGENTE
                </span>
              )}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black uppercase leading-none tracking-tighter mb-6">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-xs font-bold text-gray-500 uppercase tracking-widest py-6 border-y border-gray-100">
              <div className="flex items-center gap-2">
                <User size={16} className="text-brand-red" />
                <span>Por: Zona Sul Urgente</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-brand-blue" />
                <span>{new Date(article.publishedAt).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="ml-auto flex gap-4">
                <button className="flex items-center gap-2 hover:text-brand-red transition-colors">
                  <Share2 size={16} /> Compartilhar
                </button>
              </div>
            </div>
          </header>

          {/* Featured Media */}
          <div className="relative aspect-video w-full overflow-hidden bg-gray-900 mb-12 shadow-2xl">
            <img 
              src={article.mainImage} 
              alt={article.title}
              className="w-full h-full object-cover"
            />
            {article.videoUrl && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <a 
                  href={article.videoUrl} 
                  target="_blank"
                  className="bg-brand-red text-white p-6 rounded-full shadow-2xl transform transition-transform hover:scale-110"
                >
                  <MessageCircle size={32} fill="currentColor" />
                </a>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="prose prose-xl max-w-none mb-16">
            <p className="font-bold text-xl md:text-2xl leading-relaxed text-gray-800 mb-8 border-l-4 border-brand-red pl-6">
              Nossa equipe acaba de receber informações exclusivas sobre este caso que está impactando a Zona Sul hoje. Estamos em contato direto com as autoridades para trazer todos os detalhes.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              O incidente ocorreu no início da tarde e atraiu a atenção de centenas de moradores e motoristas que passavam pelo local. Testemunhas relatam que o impacto foi ouvido a quadras de distância, e a movimentação de viaturas é intensa neste momento.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Até o momento, não há informações confirmadas sobre vítimas graves, mas o Corpo de Bombeiros já foi acionado e está prestando os primeiros socorros. A área permanece isolada para o trabalho da perícia e para garantir a segurança de quem circula pela região.
            </p>
            <div className="bg-brand-blue/5 p-8 border-y-4 border-brand-blue my-12">
              <h3 className="text-brand-blue font-black uppercase tracking-tighter text-2xl mb-4">Atualização às {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</h3>
              <p className="text-gray-800 font-medium">
                O trânsito na região sofre fortes retenções. Especialistas recomendam que motoristas evitem as vias principais e busquem rotas alternativas se possível.
              </p>
            </div>
            <p className="text-gray-700 leading-relaxed mb-6">
              Continuaremos acompanhando o desdobramento desta notícia e traremos mais informações a qualquer momento em nossas redes sociais e aqui no portal. Se você tem imagens ou informações, envie para nosso WhatsApp.
            </p>
          </div>

          {/* Source Link */}
          {article.sourceLink && (
            <div className="mb-16">
              <a 
                href={article.sourceLink} 
                target="_blank"
                className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 font-black uppercase tracking-tighter hover:bg-brand-red transition-all"
              >
                Ver Post Original no Instagram <ArrowLeft className="rotate-180" size={20} />
              </a>
            </div>
          )}

          {/* Related Articles */}
          <section className="border-t-4 border-black pt-12">
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-8">Notícias Relacionadas</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map(a => (
                <ArticleCard key={a.slug} article={a} size="medium" />
              ))}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
