import type { Subpage } from '@/types/navigation';

const Production: Subpage = {
  name: 'Production',
  subpages: [
    {
      name: 'Graceful Shutdown & Signals',
      path: '/frameworks/nodejs/advanced/production/graceful-shutdown-signals',
    },
    {
      name: 'Process Managers & Cluster',
      path: '/frameworks/nodejs/advanced/production/process-managers-cluster',
    },
  ],
};

export default Production;
