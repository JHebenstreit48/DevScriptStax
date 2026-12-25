import type { Subpage } from '@/types/navigation';

const Monitoring: Subpage = {
  name: 'Monitoring',
  subpages: [
    {
      name: 'Logs & Metrics',
      path: '/fly/basics/monitoring/logs-metrics',
    },
    {
      name: 'Troubleshooting',
      path: '/fly/basics/monitoring/troubleshooting',
    },
  ],
};

export default Monitoring;
