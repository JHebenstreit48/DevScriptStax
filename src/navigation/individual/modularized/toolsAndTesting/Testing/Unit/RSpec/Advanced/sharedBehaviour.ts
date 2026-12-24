import type { Subpage } from '@/types/navigation';

const SharedBehaviour: Subpage = {
  name: 'Shared Behaviour',
  subpages: [
    {
      name: 'Shared Examples',
      path: '/testing/unit/rspec/advanced/shared-behaviour/shared-examples',
    },
    {
      name: 'Shared Contexts',
      path: '/testing/unit/rspec/advanced/shared-behaviour/shared-contexts',
    },
  ],
};

export default SharedBehaviour;
