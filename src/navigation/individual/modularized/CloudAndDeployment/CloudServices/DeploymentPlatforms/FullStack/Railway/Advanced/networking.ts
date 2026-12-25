import type { Subpage } from '@/types/navigation';

const Networking: Subpage = {
  name: 'Networking',
  subpages: [
    {
      name: 'Domains & SSL',
      path: '/railway/advanced/networking/domains-ssl',
    },
    {
      name: 'Static vs Services',
      path: '/railway/advanced/networking/static-vs-services',
    },
  ],
};

export default Networking;
