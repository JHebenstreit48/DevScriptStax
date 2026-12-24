import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Secrets & Policies',
      path: '/fly/advanced/security/secrets-policies',
    },
    {
      name: 'SSO & Teams',
      path: '/fly/advanced/security/sso-teams',
    },
  ],
};

export default Security;
