import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logging',
      path: '/frameworks/flask/advanced/observability/logging',
    },
    {
      name: 'Metrics & Tracing',
      path: '/frameworks/flask/advanced/observability/metrics-tracing',
    },
  ],
};

export default Observability;
