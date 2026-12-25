import type { Subpage } from '@/types/navigation';

const Operations: Subpage = {
  name: 'Operations',
  subpages: [
    {
      name: 'Queries',
      path: '/graphql/basics/operations/queries',
    },
    {
      name: 'Mutations',
      path: '/graphql/basics/operations/mutations',
    },
  ],
};

export default Operations;
