import type { Subpage } from '@/types/navigation';

const Networking: Subpage = {
  name: 'Networking',
  subpages: [
    {
      name: 'Regions & Anycast',
      path: '/fly/basics/networking/regions-anycast',
    },
    {
      name: 'Domains & TLS',
      path: '/fly/basics/networking/domains-tls',
    },
  ],
};

export default Networking;
