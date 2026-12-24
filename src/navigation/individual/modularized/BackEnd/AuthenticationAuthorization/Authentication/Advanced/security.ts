import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Brute Force',
      path: '/authentication/advanced/security/brute-force',
    },
    {
      name: 'Hijacking / CSRF',
      path: '/authentication/advanced/security/hijacking-csrf',
    },
    {
      name: 'Credential Stuffing',
      path: '/authentication/advanced/security/credential-stuffing',
    },
    {
      name: 'Passwordless',
      path: '/authentication/advanced/security/passwordless',
    },
    {
      name: 'Zero Trust',
      path: '/authentication/advanced/security/zero-trust',
    },
  ],
};

export default Security;
