import type { Subpage } from '@/types/navigation';

const Integrations: Subpage = {
  name: 'Integrations',
  subpages: [
    {
      name: 'Hosting Rewrites',
      path: '/firebase-functions/advanced/integrations/hosting-rewrites',
    },
    {
      name: 'Cloud Tasks & Workflows',
      path: '/firebase-functions/advanced/integrations/cloud-tasks-workflows',
    },
  ],
};

export default Integrations;
