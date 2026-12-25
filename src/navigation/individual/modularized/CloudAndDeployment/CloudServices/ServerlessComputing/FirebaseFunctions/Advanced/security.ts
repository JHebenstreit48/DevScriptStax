import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'IAM & Roles',
      path: '/firebase-functions/advanced/security/iam-roles',
    },
    {
      name: 'App Check & Auth',
      path: '/firebase-functions/advanced/security/app-check-auth',
    },
  ],
};

export default Security;
