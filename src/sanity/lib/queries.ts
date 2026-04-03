import { groq } from 'next-sanity';

export const ALL_ARTICLES_QUERY = groq`*[_type == "article"] | order(publishedAt desc) {
  title,
  "slug": slug.current,
  "category": category->name,
  "mainImage": mainImage.asset->url,
  videoUrl,
  publishedAt,
  isBreaking,
  sourceLink
}`;

export const ARTICLE_BY_SLUG_QUERY = groq`*[_type == "article" && slug.current == $slug][0] {
  title,
  "slug": slug.current,
  "category": category->name,
  "mainImage": mainImage.asset->url,
  videoUrl,
  content,
  publishedAt,
  isBreaking,
  sourceLink
}`;

export const CATEGORIES_QUERY = groq`*[_type == "category"] {
  name,
  "slug": slug.current
}`;
