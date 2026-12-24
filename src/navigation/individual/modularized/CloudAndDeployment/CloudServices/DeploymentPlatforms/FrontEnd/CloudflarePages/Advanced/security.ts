import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Zero Trust Access',
      path: '/cloudflare-pages/advanced/security/zero-trust-access',
    },
    {
      name: 'Security Headers & CSP',
      path: '/cloudflare-pages/advanced/security/security-headers-csp',
    },
  ],
};

export default Security;
