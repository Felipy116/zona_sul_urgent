export interface Article {
  title: string;
  slug: string;
  category: string;
  mainImage: string;
  publishedAt: string;
  isBreaking?: boolean;
  videoUrl?: string;
  sourceLink?: string;
}

export const MOCK_ARTICLES: Article[] = [
  {
    title: "Nova Notícia de Teste: Como gerenciar seu conteúdo no Zona Sul Urgente",
    slug: "nova-noticia-teste-guia",
    category: "COMUNIDADE",
    mainImage: "/images/landscape.png",
    publishedAt: new Date().toISOString(),
    isBreaking: false,
    sourceLink: "https://www.instagram.com/zonasulurgente/",
  },
  {
    title: "Operação Policial na Rocinha: Trânsito Interrompido na Autoestrada Lagoa-Barra",
    slug: "operacao-policial-rocinha-transito-interrompido",
    category: "SEGURANÇA",
    mainImage: "/images/police.png",
    videoUrl: "https://www.instagram.com/reels/example/",
    publishedAt: new Date().toISOString(),
    isBreaking: true,
  },
  {
    title: "Acidente entre dois carros complica o fluxo no túnel Rebouças sentido Lagoa",
    slug: "acidente-tunel-reboucas-lagoa",
    category: "TRÂNSITO",
    mainImage: "/images/accident.png",
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    isBreaking: false,
  },
  {
    title: "Nova iluminação em LED chega ao Jardim Botânico nesta semana",
    slug: "nova-iluminacao-led-jardim-botanico",
    category: "COMUNIDADE",
    mainImage: "/images/landscape.png",
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    isBreaking: false,
  },
  {
    title: "Feira de adoção de animais na Praça General Osório no próximo domingo",
    slug: "feira-adocao-animais-ipanema",
    category: "EVENTOS",
    mainImage: "/images/landscape.png",
    publishedAt: new Date(Date.now() - 10800000).toISOString(),
    isBreaking: false,
  },
  {
    title: "Interrupção programada de água em Copacabana para manutenção na rede",
    slug: "manutencao-rede-agua-copacabana",
    category: "UTILIDADE",
    mainImage: "/images/landscape.png",
    publishedAt: new Date(Date.now() - 14400000).toISOString(),
    isBreaking: false,
  }
];

export const MOCK_TICKER = [
  "ATENÇÃO: Operação policial na Rocinha complica trânsito na Autoestrada Lagoa-Barra",
  "Túnel Rebouças com retenção no sentido Lagoa devido a acidente leve",
  "Previsão de chuva forte para o fim da tarde na Zona Sul",
  "VLT com operação normal no Centro e Porto Maravilha"
];

