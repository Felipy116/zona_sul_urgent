import { type SchemaTypeDefinition } from 'sanity';
import { article } from './schemas/article';
import { category } from './schemas/category';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [article, category],
};
