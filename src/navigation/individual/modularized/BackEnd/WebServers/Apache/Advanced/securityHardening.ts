import type { Subpage } from '@/types/navigation';

const SecurityHardening: Subpage = {
  name: 'Security & Hardening',
  subpages: [
    {
      name: 'Security Best Practices',
      path: '/apache/advanced/security-hardening/security-best-practices',
    },
    {
      name: 'TLS/SSL Certificates',
      path: '/apache/advanced/security-hardening/tls-ssl-certificates',
    },
    {
      name: 'Rate Limiting & Filtering',
      path: '/apache/advanced/security-hardening/rate-limiting-filtering',
    },
    {
      name: 'ModSecurity (WAF)',
      path: '/apache/advanced/security-hardening/modsecurity-waf',
    },
  ],
};

export default SecurityHardening;
