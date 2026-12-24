import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Security Headers & CSP',
      path: '/vercel/advanced/security/security-headers-csp',
    },
    {
      name: 'Protected Routes',
      path: '/vercel/advanced/security/protected-routes',
    },
  ],
};

export default Security;
