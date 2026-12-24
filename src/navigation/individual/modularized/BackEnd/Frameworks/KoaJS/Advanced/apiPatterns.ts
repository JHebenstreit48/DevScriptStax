import type { Subpage } from '@/types/navigation';

const APIPatterns: Subpage = {
  name: 'API Patterns',
  subpages: [
    {
      name: 'REST in Koa',
      path: '/frameworks/koa/advanced/api-patterns/rest-in-koa',
    },
    {
      name: 'GraphQL (Koa)',
      path: '/frameworks/koa/advanced/api-patterns/graphql-koa',
    },
  ],
};

export default APIPatterns;
