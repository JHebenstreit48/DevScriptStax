import type { Subpage } from '@/types/navigation';

const CostScaling: Subpage = {
  name: 'Cost & Scaling',
  subpages: [
    {
      name: 'Limits & Quotas',
      path: '/cloudflare-workers/advanced/cost-scaling/limits-quotas',
    },
    {
      name: 'Cost Controls',
      path: '/cloudflare-workers/advanced/cost-scaling/cost-controls',
    },
  ],
};

export default CostScaling;
