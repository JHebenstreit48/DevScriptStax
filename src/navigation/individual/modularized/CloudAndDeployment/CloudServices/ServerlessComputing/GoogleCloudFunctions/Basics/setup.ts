import type { Subpage } from '@/types/navigation';

const Setup: Subpage = {
  name: 'Setup',
  subpages: [
    {
      name: 'gcloud & Auth',
      path: '/google-cloud-functions/basics/setup/gcloud-auth',
    },
    {
      name: 'First Deploy',
      path: '/google-cloud-functions/basics/setup/first-deploy',
    },
  ],
};

export default Setup;
