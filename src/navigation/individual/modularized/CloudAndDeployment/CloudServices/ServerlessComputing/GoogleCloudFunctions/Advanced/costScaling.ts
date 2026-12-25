import type { Subpage } from '@/types/navigation';

const CostScaling: Subpage = {
  name: 'Cost & Scaling',
  subpages: [
    {
      name: 'Cost Controls',
      path: '/google-cloud-functions/advanced/cost-scaling/cost-controls',
    },
    {
      name: 'Concurrency & Throughput',
      path: '/google-cloud-functions/advanced/cost-scaling/concurrency-throughput',
    },
  ],
};

export default CostScaling;
