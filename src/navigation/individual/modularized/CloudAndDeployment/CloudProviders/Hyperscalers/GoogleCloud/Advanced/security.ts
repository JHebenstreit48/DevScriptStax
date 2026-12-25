import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security & Compliance',
  subpages: [
    {
      name: 'Security Command Center',
      path: '/cloud-providers/hyperscalers/google-cloud/advanced/security/security-command-center',
    },
    {
      name: 'Secret Manager & KMS',
      path: '/cloud-providers/hyperscalers/google-cloud/advanced/security/secret-manager-and-kms',
    },
  ],
};

export default Security;
