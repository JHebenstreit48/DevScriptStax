import type { Subpage } from '@/types/navigation';

const Fundamentals: Subpage = {
  name: 'Fundamentals',
  subpages: [
    {
      name: 'Account Setup & Free Tier',
      path: '/cloud-providers/hyperscalers/aws/basics/fundamentals/account-setup',
    },
    {
      name: 'Console Overview',
      path: '/cloud-providers/hyperscalers/aws/basics/fundamentals/console-overview',
    },
    {
      name: 'AWS CLI Setup',
      path: '/cloud-providers/hyperscalers/aws/basics/fundamentals/cli-setup',
    },
  ],
};

export default Fundamentals;
