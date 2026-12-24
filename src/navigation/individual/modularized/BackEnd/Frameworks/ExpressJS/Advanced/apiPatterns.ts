import type { Subpage } from '@/types/navigation';

const APIPatterns: Subpage = {
  name: 'API Patterns',
  subpages: [
    {
      name: 'REST in Express',
      path: '/frameworks/express/advanced/api-patterns/rest-in-express',
    },
    {
      name: 'GraphQL (Express)',
      path: '/frameworks/express/advanced/api-patterns/graphql-express',
    },
  ],
};

export default APIPatterns;
