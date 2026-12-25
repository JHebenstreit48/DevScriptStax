import type { Subpage } from '@/types/navigation';

const PerformanceHardening: Subpage = {
  name: 'Performance & Hardening',
  subpages: [
    {
      name: 'Workers, Threads & Concurrency',
      path: '/servers-general/advanced/performance-hardening/workers-threads-concurrency',
    },
    {
      name: 'Caching & Compression',
      path: '/servers-general/advanced/performance-hardening/caching-and-compression',
    },
    {
      name: 'TLS Certificates Management',
      path: '/servers-general/advanced/performance-hardening/tls-certificates-management',
    },
    {
      name: 'Least Privilege & OS Hardening',
      path: '/servers-general/advanced/performance-hardening/least-privilege-os-hardening',
    },
    {
      name: 'Secrets & Environment Config',
      path: '/servers-general/advanced/performance-hardening/secrets-and-env-config',
    },
  ],
};

export default PerformanceHardening;
