import type { Subpage } from '@/types/navigation';

const IndexesOptimization: Subpage = {
  name: 'Indexes & Optimization',
  subpages: [
    {
      name: 'Index Basics',
      path: '/mysql/advanced/indexes-optimization/index-basics',
    },
    {
      name: 'Managing Indexes',
      path: '/mysql/advanced/indexes-optimization/managing-indexes',
    },
    {
      name: 'EXPLAIN & Plans',
      path: '/mysql/advanced/indexes-optimization/explain-plans',
    },
    {
      name: 'Query Tuning',
      path: '/mysql/advanced/indexes-optimization/query-tuning',
    },
  ],
};

export default IndexesOptimization;
