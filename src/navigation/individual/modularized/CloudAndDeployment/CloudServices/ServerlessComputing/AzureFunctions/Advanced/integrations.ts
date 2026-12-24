import type { Subpage } from '@/types/navigation';

const Integrations: Subpage = {
  name: 'Integrations',
  subpages: [
    {
      name: 'API Management',
      path: '/azure-functions/advanced/integrations/api-management',
    },
    {
      name: 'Event Grid & Storage',
      path: '/azure-functions/advanced/integrations/event-grid-storage',
    },
  ],
};

export default Integrations;
