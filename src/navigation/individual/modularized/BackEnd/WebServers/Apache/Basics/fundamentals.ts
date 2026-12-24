import type { Subpage } from '@/types/navigation';

const Fundamentals: Subpage = {
  name: 'Fundamentals',
  subpages: [
    {
      name: 'Introduction',
      path: '/apache/basics/fundamentals/introduction',
    },
    {
      name: 'How Apache Works',
      path: '/apache/basics/fundamentals/how-apache-works',
    },
    {
      name: 'Apache vs Nginx',
      path: '/apache/basics/fundamentals/apache-vs-nginx',
    },
    {
      name: 'Common Use Cases',
      path: '/apache/basics/fundamentals/common-use-cases',
    },
  ],
};

export default Fundamentals;
