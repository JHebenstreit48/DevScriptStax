import type { Subpage } from '@/types/navigation';

const Routing: Subpage = {
  name: 'Routing',
  subpages: [
    {
      name: 'Rewrites & Redirects',
      path: '/vercel/basics/routing/rewrites-redirects',
    },
    {
      name: 'Headers & CORS',
      path: '/vercel/basics/routing/headers-cors',
    },
  ],
};

export default Routing;
