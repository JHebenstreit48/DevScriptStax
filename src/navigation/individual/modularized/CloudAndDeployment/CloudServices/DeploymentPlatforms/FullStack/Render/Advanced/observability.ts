import type { Subpage } from '@/types/navigation';

const Observability: Subpage = {
  name: 'Observability',
  subpages: [
    {
      name: 'Logs, Metrics & Debugging',
      path: '/render/advanced/observability/logs-metrics-debugging',
    },
    {
      name: 'Alerts & Notifications',
      path: '/render/advanced/observability/alerts',
    },
  ],
};

export default Observability;
