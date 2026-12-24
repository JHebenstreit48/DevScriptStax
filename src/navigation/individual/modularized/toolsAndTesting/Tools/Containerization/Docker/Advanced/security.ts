import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Best Practices',
      path: '/tools/containerization/docker/security',
    },
    {
      name: 'Secrets & Scanning',
      path: '/tools/containerization/docker/advanced/security/secrets-scanning',
    },
  ],
};

export default Security;
