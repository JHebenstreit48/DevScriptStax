import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logs & Metrics',
      path: '/fastly-compute/basics/observability/logs-metrics',
    },
    {
      name: 'Real-Time Analytics',
      path: '/fastly-compute/basics/observability/real-time-analytics',
    },
  ],
};

export default Observability;
