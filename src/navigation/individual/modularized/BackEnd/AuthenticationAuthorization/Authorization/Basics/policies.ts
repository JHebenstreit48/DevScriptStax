import type { Subpage } from '@/types/navigation';

const Policies: Subpage = {
  name: 'Policies & Access',
  subpages: [
    {
      name: 'Static / Dynamic Rules',
      path: '/authorization/basics/policies/static-dynamic',
    },
    {
      name: 'Hierarchical Roles',
      path: '/authorization/basics/policies/roles-hierarchy',
    },
  ],
};

export default Policies;
