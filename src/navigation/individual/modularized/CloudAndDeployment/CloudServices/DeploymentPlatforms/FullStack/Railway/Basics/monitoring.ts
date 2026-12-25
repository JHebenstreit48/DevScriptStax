import type { Subpage } from '@/types/navigation';

const Monitoring: Subpage = {
  name: 'Monitoring',
  subpages: [
    {
      name: 'Logs & Metrics',
      path: '/railway/basics/monitoring/logs-metrics',
    },
    {
      name: 'Debugging Deploys',
      path: '/railway/basics/monitoring/debugging-deploys',
    },
  ],
};

export default Monitoring;
