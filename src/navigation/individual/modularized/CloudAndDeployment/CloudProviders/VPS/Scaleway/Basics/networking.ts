import type { Subpage } from '@/types/navigation';

const Networking: Subpage = {
  name: 'Networking Basics',
  subpages: [
    {
      name: 'Private Networks & Security Groups',
      path: '/cloud-providers/vps/scaleway/basics/networking/private-networks-and-security-groups',
    },
    {
      name: 'Load Balancers',
      path: '/cloud-providers/vps/scaleway/basics/networking/load-balancers',
    },
  ],
};

export default Networking;
