import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Security & Compliance in CircleCI',
      path: '/ci-cd/circle-ci/advanced/security/security',
    },
    {
      name: 'Contexts & Secrets',
      path: '/ci-cd/circle-ci/advanced/security/contexts-secrets',
    },
  ],
};

export default Security;
