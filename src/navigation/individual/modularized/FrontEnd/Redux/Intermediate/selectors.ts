import type { Subpage } from '@/types/navigation';

const Selectors: Subpage = {
  name: 'Selectors',
  subpages: [
    {
      name: 'createSelector',
      path: '/redux/intermediate/selectors/create-selector',
    },
    {
      name: 'Memoization & Pitfalls',
      path: '/redux/intermediate/selectors/memoization-and-pitfalls',
    },
  ],
};

export default Selectors;
