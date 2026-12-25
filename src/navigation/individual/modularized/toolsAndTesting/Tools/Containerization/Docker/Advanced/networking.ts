import type { Subpage } from '@/types/navigation';

const Networking: Subpage = {
  name: 'Networking',
  subpages: [
    {
      name: 'Networks & Drivers',
      path: '/tools/containerization/docker/advanced/networking/networks',
    },
    {
      name: 'Ports, DNS, Connectivity',
      path: '/tools/containerization/docker/advanced/networking/ports-dns',
    },
  ],
};

export default Networking;
