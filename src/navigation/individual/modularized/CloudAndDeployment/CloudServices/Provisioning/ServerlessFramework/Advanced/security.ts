import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'IAM & Policies',
      path: '/serverless-framework/advanced/security/iam-policies',
    },
    {
      name: 'Secrets',
      path: '/serverless-framework/advanced/security/secrets',
    },
  ],
};

export default Security;
