import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Security & Authentication',
      path: '/ci-cd/jenkins/advanced/security/security',
    },
    {
      name: 'Credentials & Secrets',
      path: '/ci-cd/jenkins/advanced/security/credentials-secrets',
    },
  ],
};

export default Security;
