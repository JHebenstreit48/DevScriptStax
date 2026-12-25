import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logs & Metrics',
      path: '/firebase-functions/basics/observability/logs-metrics',
    },
    {
      name: 'Error Reporting',
      path: '/firebase-functions/basics/observability/error-reporting',
    },
  ],
};

export default Observability;
