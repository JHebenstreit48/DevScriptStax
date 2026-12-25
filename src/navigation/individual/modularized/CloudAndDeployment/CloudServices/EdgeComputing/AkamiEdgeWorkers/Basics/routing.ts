import type { Subpage } from '@/types/navigation';

const Routing: Subpage = {
  name: 'Routing',
  subpages: [
    {
      name: 'Property Rules',
      path: '/akamai-edgeworkers/basics/routing/property-rules',
    },
    {
      name: 'Edge Hostnames & Certs',
      path: '/akamai-edgeworkers/basics/routing/edge-hostnames-certs',
    },
  ],
};

export default Routing;
