import type { Subpage } from '@/types/navigation';

const Networking: Subpage = {
  name: 'Networking Basics',
  subpages: [
    {
      name: 'VLANs & Firewalls',
      path: '/cloud-providers/vps/linode/basics/networking/vlans-and-firewalls',
    },
    {
      name: 'NodeBalancers',
      path: '/cloud-providers/vps/linode/basics/networking/nodebalancers',
    },
  ],
};

export default Networking;
