import type { Subpage } from '@/types/navigation';

const CostScaling: Subpage = {
  name: 'Cost & Scaling',
  subpages: [
    {
      name: 'Limits & Quotas',
      path: '/akamai-edgeworkers/advanced/cost-scaling/limits-quotas',
    },
    {
      name: 'Cost Controls',
      path: '/akamai-edgeworkers/advanced/cost-scaling/cost-controls',
    },
  ],
};

export default CostScaling;
