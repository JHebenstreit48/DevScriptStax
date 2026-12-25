import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logging Middleware',
      path: '/frameworks/express/advanced/observability/logging-middleware',
    },
    {
      name: 'Metrics & Tracing',
      path: '/frameworks/express/advanced/observability/metrics-tracing',
    },
  ],
};

export default Observability;
