import type { Subpage } from '@/types/navigation';

const Queries: Subpage = {
  name: 'Queries',
  subpages: [
    {
      name: 'useQuery',
      path: '/apollo/client/basics/queries/usequery',
    },
    {
      name: 'Variables & Headers',
      path: '/apollo/client/basics/queries/variables-headers',
    },
  ],
};

export default Queries;
