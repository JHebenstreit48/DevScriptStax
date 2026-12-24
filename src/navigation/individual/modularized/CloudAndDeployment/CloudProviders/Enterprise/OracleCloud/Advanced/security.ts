import type { Subpage } from '@/types/navigation';

const Security: Subpage = {
  name: 'Security & Compliance',
  subpages: [
    {
      name: 'Cloud Guard',
      path: '/cloud-providers/enterprise/oracle-cloud/advanced/security/cloud-guard',
    },
    {
      name: 'Vault & Key Management',
      path: '/cloud-providers/enterprise/oracle-cloud/advanced/security/vault-and-key-management',
    },
  ],
};

export default Security;
