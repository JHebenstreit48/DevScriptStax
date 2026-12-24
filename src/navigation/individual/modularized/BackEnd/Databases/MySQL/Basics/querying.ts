import type { Subpage } from '@/types/navigation';

const Querying: Subpage = {
  name: 'Querying',
  subpages: [
    {
      name: 'Filtering & Sorting',
      path: '/mysql/basics/querying/filtering-sorting',
    },
    {
      name: 'Aggregations & GROUP BY',
      path: '/mysql/basics/querying/aggregations-group-by',
    },
  ],
};

export default Querying;
