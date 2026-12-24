import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logging Middleware',
      path: '/frameworks/koa/advanced/observability/logging-middleware',
    },
    {
      name: 'Metrics & Tracing',
      path: '/frameworks/koa/advanced/observability/metrics-tracing',
    },
  ],
};

export default Observability;
