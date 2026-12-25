import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Studio Metrics',
      path: '/apollo/server/advanced/observability/studio-metrics',
    },
    {
      name: 'Tracing',
      path: '/apollo/server/advanced/observability/tracing',
    },
  ],
};

export default Observability;
