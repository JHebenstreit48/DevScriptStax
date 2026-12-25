import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logs & Metrics',
      path: '/google-cloud-functions/basics/observability/logs-metrics',
    },
    {
      name: 'Error Reporting & Traces',
      path: '/google-cloud-functions/basics/observability/error-traces',
    },
  ],
};

export default Observability;
