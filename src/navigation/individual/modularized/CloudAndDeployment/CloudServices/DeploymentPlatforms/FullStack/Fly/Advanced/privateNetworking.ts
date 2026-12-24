import type { Subpage } from '@/types/navigation';

const PrivateNetworking: Subpage = {
  name: 'Private Networking',
  subpages: [
    {
      name: 'Org & WireGuard',
      path: '/fly/advanced/private-networking/org-wireguard',
    },
    {
      name: 'Service Mesh',
      path: '/fly/advanced/private-networking/service-mesh',
    },
  ],
};

export default PrivateNetworking;
