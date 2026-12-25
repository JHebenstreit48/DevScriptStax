import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security & Compliance',
  subpages: [
    {
      name: 'Microsoft Defender for Cloud',
      path: '/cloud-providers/hyperscalers/azure/advanced/security/defender-for-cloud',
    },
    {
      name: 'Key Vault',
      path: '/cloud-providers/hyperscalers/azure/advanced/security/key-vault',
    },
  ],
};

export default Security;
