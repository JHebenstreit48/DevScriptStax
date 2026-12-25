import type { Subpage } from '@/types/navigation';

const Middleware: Subpage = {
  name: 'Middleware',
  subpages: [
    {
      name: 'Core Middleware',
      path: '/frameworks/koa/basics/middleware/core',
    },
    {
      name: 'Custom Middleware',
      path: '/frameworks/koa/basics/middleware/custom',
    },
    {
      name: 'Error Handling',
      path: '/frameworks/koa/basics/middleware/error-handling',
    },
  ],
};

export default Middleware;
