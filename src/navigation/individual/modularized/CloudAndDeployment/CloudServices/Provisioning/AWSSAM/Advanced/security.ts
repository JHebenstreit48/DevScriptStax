import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security',
  subpages: [
    {
      name: 'Secrets & KMS',
      path: '/aws-sam/advanced/security/secrets-kms',
    },
    {
      name: 'Permissions',
      path: '/aws-sam/advanced/security/permissions',
    },
  ],
};

export default Security;
