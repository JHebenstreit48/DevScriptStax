import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Teams & Roles',
      path: '/railway/advanced/security/teams-roles',
    },
    {
      name: 'Secrets & Access',
      path: '/railway/advanced/security/secrets-access',
    },
  ],
};

export default Security;
