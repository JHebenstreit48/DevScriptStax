import type { Subpage } from '@/types/navigation';

const Cost: Subpage = {
  name: 'Cost Optimization',
  subpages: [
    {
      name: 'Reserved Instances & Savings Plans',
      path: '/cloud-providers/hyperscalers/aws/advanced/cost/reserved-instances-and-savings-plans',
    },
    {
      name: 'Spot Instances',
      path: '/cloud-providers/hyperscalers/aws/advanced/cost/spot-instances',
    },
  ],
};

export default Cost;
