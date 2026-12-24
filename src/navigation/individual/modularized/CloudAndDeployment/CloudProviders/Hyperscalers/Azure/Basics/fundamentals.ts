import type { Subpage } from '@/types/navigation';

const Fundamentals: Subpage = {
  name: 'Fundamentals',
  subpages: [
    {
      name: 'Account Setup & Free Tier',
      path: '/cloud-providers/hyperscalers/azure/basics/fundamentals/account-setup',
    },
    {
      name: 'Portal Overview',
      path: '/cloud-providers/hyperscalers/azure/basics/fundamentals/portal-overview',
    },
    {
      name: 'Azure CLI Setup',
      path: '/cloud-providers/hyperscalers/azure/basics/fundamentals/cli-setup',
    },
  ],
};

export default Fundamentals;
