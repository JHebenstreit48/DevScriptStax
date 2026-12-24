import type { Subpage } from '@/types/navigation';

const Performance: Subpage = {
  name: 'Performance',
  subpages: [
    {
      name: 'Caching (Flask-Caching)',
      path: '/frameworks/flask/advanced/performance/caching',
    },
    {
      name: 'Compression',
      path: '/frameworks/flask/advanced/performance/compression',
    },
  ],
};

export default Performance;
