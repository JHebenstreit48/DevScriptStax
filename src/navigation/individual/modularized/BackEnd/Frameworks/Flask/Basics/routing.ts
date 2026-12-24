import type { Subpage } from '@/types/navigation';

const Routing: Subpage = {
  name: 'Routing',
  subpages: [
    {
      name: 'Basics',
      path: '/frameworks/flask/basics/routing/basics',
    },
    {
      name: 'Dynamic Routes',
      path: '/frameworks/flask/basics/routing/dynamic-routes',
    },
    {
      name: 'Error Handling',
      path: '/frameworks/flask/basics/routing/error-handling',
    },
  ],
};

export default Routing;
