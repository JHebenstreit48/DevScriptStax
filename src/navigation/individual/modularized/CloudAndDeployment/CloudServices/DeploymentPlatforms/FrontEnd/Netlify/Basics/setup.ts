import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'Account & First Deploy',
      path: '/cloud-services/deployment/front-end/netlify/basics/setup/account-and-first-deploy',
    },
    {
      name: 'Custom Domain & HTTPS',
      path: '/cloud-services/deployment/front-end/netlify/basics/setup/custom-domain-https',
    },
  ],
};

export default Setup;
