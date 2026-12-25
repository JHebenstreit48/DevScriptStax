import type { Subpage } from '@/types/navigation';

const Mutations: Subpage = {
  name: 'Mutations',
  subpages: [
    {
      name: 'useMutation',
      path: '/apollo/client/basics/mutations/usemutation',
    },
    {
      name: 'Optimistic UI',
      path: '/apollo/client/basics/mutations/optimistic-ui',
    },
  ],
};

export default Mutations;
