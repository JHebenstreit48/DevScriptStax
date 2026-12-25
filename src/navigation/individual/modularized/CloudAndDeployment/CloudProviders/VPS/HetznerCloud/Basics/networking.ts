import type { Subpage } from '@/types/navigation';

const Networking: Subpage = {
  name: 'Networking Basics',
  subpages: [
    {
      name: 'Private Networks & Firewalls',
      path: '/cloud-providers/vps/hetzner-cloud/basics/networking/private-networks-and-firewalls',
    },
    {
      name: 'Load Balancers',
      path: '/cloud-providers/vps/hetzner-cloud/basics/networking/load-balancers',
    },
  ],
};

export default Networking;
