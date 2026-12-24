import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logs & Metrics',
      path: '/aws-lambda/basics/observability/logs-metrics',
    },
    {
      name: 'X-Ray Tracing',
      path: '/aws-lambda/basics/observability/xray-tracing',
    },
  ],
};

export default Observability;
