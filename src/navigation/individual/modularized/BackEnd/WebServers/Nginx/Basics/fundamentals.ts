import type { Subpage } from '@/types/navigation';

const Fundamentals: Subpage = {
  name: 'Fundamentals',
  subpages: [
    {
      name: 'Introduction',
      path: '/nginx/basics/fundamentals/introduction',
    },
    {
      name: 'How Nginx Works',
      path: '/nginx/basics/fundamentals/how-nginx-works',
    },
    {
      name: 'Nginx vs Apache',
      path: '/nginx/basics/fundamentals/nginx-vs-apache',
    },
    {
      name: 'Common Use Cases',
      path: '/nginx/basics/fundamentals/common-use-cases',
    },
  ],
};

export default Fundamentals;
