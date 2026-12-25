import type { Subpage } from '@/types/navigation';

const Fundamentals: Subpage = {
  name: 'Fundamentals',
  subpages: [
    {
      name: 'Account Setup & Free Tier',
      path: '/cloud-providers/hyperscalers/google-cloud/basics/fundamentals/account-setup',
    },
    {
      name: 'Console & Cloud Shell',
      path: '/cloud-providers/hyperscalers/google-cloud/basics/fundamentals/console-and-cloud-shell',
    },
    {
      name: 'gcloud CLI Setup',
      path: '/cloud-providers/hyperscalers/google-cloud/basics/fundamentals/gcloud-cli-setup',
    },
  ],
};

export default Fundamentals;
