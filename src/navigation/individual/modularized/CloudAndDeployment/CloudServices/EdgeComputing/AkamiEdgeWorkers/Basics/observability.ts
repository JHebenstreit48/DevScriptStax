import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logs & Metrics',
      path: '/akamai-edgeworkers/basics/observability/logs-metrics',
    },
    {
      name: 'Debugging & Validation',
      path: '/akamai-edgeworkers/basics/observability/debugging-validation',
    },
  ],
};

export default Observability;
