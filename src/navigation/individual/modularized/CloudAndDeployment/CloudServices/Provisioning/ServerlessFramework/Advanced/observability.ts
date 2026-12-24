import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logs & Metrics',
      path: '/serverless-framework/advanced/observability/logs-metrics',
    },
    {
      name: 'Tracing',
      path: '/serverless-framework/advanced/observability/tracing',
    },
  ],
};

export default Observability;
