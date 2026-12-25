import type { Subpage } from '@/types/navigation';

const IndexesAndPlanning: Subpage = {
  name: 'Indexes & Planning',
  subpages: [
    {
      name: 'Index Basics',
      path: '/sqlite/advanced/indexes-and-planning/index-basics',
    },
    {
      name: 'EXPLAIN & Planner',
      path: '/sqlite/advanced/indexes-and-planning/explain-and-planner',
    },
    {
      name: 'ANALYZE & Stats',
      path: '/sqlite/advanced/indexes-and-planning/analyze-and-stats',
    },
  ],
};

export default IndexesAndPlanning;
