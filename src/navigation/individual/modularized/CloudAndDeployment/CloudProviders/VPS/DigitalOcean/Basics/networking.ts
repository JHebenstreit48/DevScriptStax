import type { Subpage } from '@/types/navigation';

const Networking: Subpage = {
  name: 'Networking Basics',
  subpages: [
    {
      name: 'VPC & Firewalls',
      path: '/cloud-providers/vps/digitalocean/basics/networking/vpc-and-firewalls',
    },
    {
      name: 'Load Balancers',
      path: '/cloud-providers/vps/digitalocean/basics/networking/load-balancers',
    },
  ],
};

export default Networking;
