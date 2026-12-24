import type { Subpage } from '@/types/navigation';

const APIPatterns: Subpage = {
  name: 'API Patterns',
  subpages: [
    {
      name: 'REST in Flask',
      path: '/frameworks/flask/advanced/api-patterns/rest-in-flask',
    },
    {
      name: 'GraphQL (Flask)',
      path: '/frameworks/flask/advanced/api-patterns/graphql-flask',
    },
  ],
};

export default APIPatterns;
