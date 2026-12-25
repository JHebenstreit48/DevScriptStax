import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logs & Metrics',
      path: '/azure-functions/basics/observability/logs-metrics',
    },
    {
      name: 'App Insights & Traces',
      path: '/azure-functions/basics/observability/app-insights-traces',
    },
  ],
};

export default Observability;
