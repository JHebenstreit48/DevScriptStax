import type { Subpage } from '@/types/navigation';

const SecurityAccess: Subpage = {
  name: 'Security & Access',
  subpages: [
    {
      name: 'Zero Trust Access',
      path: '/cloudflare-workers/advanced/security-access/zero-trust-access',
    },
    {
      name: 'Secrets & Permissions',
      path: '/cloudflare-workers/advanced/security-access/secrets-permissions',
    },
  ],
};

export default SecurityAccess;
