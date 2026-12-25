import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security & Compliance',
  subpages: [
    {
      name: 'Security Hub & GuardDuty',
      path: '/cloud-providers/hyperscalers/aws/advanced/security/security-hub-and-guardduty',
    },
    {
      name: 'KMS & Secrets Manager',
      path: '/cloud-providers/hyperscalers/aws/advanced/security/kms-and-secrets-manager',
    },
  ],
};

export default Security;
