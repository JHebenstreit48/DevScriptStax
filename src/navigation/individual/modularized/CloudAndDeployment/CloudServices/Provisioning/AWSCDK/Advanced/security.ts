import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'IAM & Policies',
      path: '/aws-cdk/advanced/security/iam-policies',
    },
    {
      name: 'Secrets & KMS',
      path: '/aws-cdk/advanced/security/secrets-kms',
    },
  ],
};

export default Security;
