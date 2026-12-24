import type { Subpage } from '@/types/navigation';

const SecurityAccess: Subpage = {
  name: 'Security & Access',
  subpages: [
    {
      name: 'TLS & mTLS',
      path: '/fastly-compute/advanced/security-access/tls-mtls',
    },
    {
      name: 'WAF & Controls',
      path: '/fastly-compute/advanced/security-access/waf-controls',
    },
  ],
};

export default SecurityAccess;
