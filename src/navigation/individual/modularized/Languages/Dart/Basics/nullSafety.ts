import type { Subpage } from '@/types/navigation';

const NullSafety: Subpage = {
  name: 'Null Safety',
  subpages: [
    {
      name: 'Concepts',
      path: '/dart/basics/null-safety/concepts',
    },
    {
      name: 'Definite Assign',
      path: '/dart/basics/null-safety/definite-assign',
    },
  ],
};

export default NullSafety;
