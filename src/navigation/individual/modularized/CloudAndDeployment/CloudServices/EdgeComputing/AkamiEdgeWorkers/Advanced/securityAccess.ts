import type { Subpage } from '@/types/navigation';

const SecurityAccess: Subpage = {
  name: 'Security & Access',
  subpages: [
    {
      name: 'TLS & mTLS',
      path: '/akamai-edgeworkers/advanced/security-access/tls-mtls',
    },
    {
      name: 'Auth & JWT',
      path: '/akamai-edgeworkers/advanced/security-access/auth-jwt',
    },
  ],
};

export default SecurityAccess;
