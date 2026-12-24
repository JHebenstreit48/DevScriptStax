import type { Subpage } from '@/types/navigation';

const Integrations: Subpage = {
  name: 'Integrations',
  subpages: [
    {
      name: 'Eventarc Routes',
      path: '/google-cloud-functions/advanced/integrations/eventarc-routes',
    },
    {
      name: 'Cloud Run Interop',
      path: '/google-cloud-functions/advanced/integrations/cloud-run-interop',
    },
  ],
};

export default Integrations;
