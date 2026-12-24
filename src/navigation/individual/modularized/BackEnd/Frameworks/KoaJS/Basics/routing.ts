import type { Subpage } from '@/types/navigation';

const Routing: Subpage = {
  name: 'Routing',
  subpages: [
    {
      name: 'Basics',
      path: '/frameworks/koa/basics/routing/basics',
    },
    {
      name: 'Koa Router',
      path: '/frameworks/koa/basics/routing/koa-router',
    },
    {
      name: 'Params & Query',
      path: '/frameworks/koa/basics/routing/params-query',
    },
  ],
};

export default Routing;
