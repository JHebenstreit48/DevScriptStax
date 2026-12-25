import type { Subpage } from '@/types/navigation';

const SecurityHardening: Subpage = {
  name: 'Security & Hardening',
  subpages: [
    {
      name: 'TLS/SSL Certificates',
      path: '/nginx/advanced/security-hardening/tls-ssl-certificates',
    },
    {
      name: 'Rate Limiting & Throttling',
      path: '/nginx/advanced/security-hardening/rate-limiting-throttling',
    },
    {
      name: 'Headers & HSTS',
      path: '/nginx/advanced/security-hardening/headers-hsts',
    },
  ],
};

export default SecurityHardening;
