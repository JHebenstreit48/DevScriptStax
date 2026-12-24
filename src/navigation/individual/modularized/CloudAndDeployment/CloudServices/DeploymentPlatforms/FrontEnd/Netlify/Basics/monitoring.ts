import type { Subpage } from '@/types/navigation';

const Monitoring: Subpage = {
  name: 'Monitoring',
  subpages: [
    {
      name: 'Logs & Metrics',
      path: '/cloud-services/deployment/front-end/netlify/basics/monitoring/logs-metrics',
    },
    {
      name: 'Debugging Deploys',
      path: '/cloud-services/deployment/front-end/netlify/basics/monitoring/debugging-deploys',
    },
  ],
};

export default Monitoring;
