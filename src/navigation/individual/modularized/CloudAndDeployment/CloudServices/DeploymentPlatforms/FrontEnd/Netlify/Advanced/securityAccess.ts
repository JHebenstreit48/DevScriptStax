import type { Subpage } from '@/types/navigation';

const SecurityAccess: Subpage = {
  name: 'Security & Access',
  subpages: [
    {
      name: 'Security Headers & CSP',
      path: '/netlify/advanced/security-access/security-headers-csp',
    },
    {
      name: 'Protected Routes & Roles',
      path: '/netlify/advanced/security-access/protected-routes-roles',
    },
  ],
};

export default SecurityAccess;
