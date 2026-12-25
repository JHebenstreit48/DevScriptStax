import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logs & Metrics',
      path: '/cloudflare-workers/basics/observability/logs-metrics',
    },
    {
      name: 'Traces & Errors',
      path: '/cloudflare-workers/basics/observability/traces-errors',
    },
  ],
};

export default Observability;
