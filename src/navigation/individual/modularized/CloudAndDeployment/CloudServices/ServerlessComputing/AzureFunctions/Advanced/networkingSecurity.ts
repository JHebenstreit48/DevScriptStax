import type { Subpage } from '@/types/navigation';

const NetworkingSecurity: Subpage = {
  name: 'Networking & Security',
  subpages: [
    {
      name: 'VNet Integration',
      path: '/azure-functions/advanced/networking-security/vnet-integration',
    },
    {
      name: 'Managed Identity & RBAC',
      path: '/azure-functions/advanced/networking-security/managed-identity-rbac',
    },
  ],
};

export default NetworkingSecurity;
