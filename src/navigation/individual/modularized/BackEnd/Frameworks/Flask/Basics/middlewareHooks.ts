import type { Subpage } from '@/types/navigation';

const MiddlewareHooks: Subpage = {
  name: 'Middleware & Hooks',
  subpages: [
    {
      name: 'Request Hooks',
      path: '/frameworks/flask/basics/middleware-hooks/request-hooks',
    },
    {
      name: 'WSGI Middleware',
      path: '/frameworks/flask/basics/middleware-hooks/wsgi-middleware',
    },
  ],
};

export default MiddlewareHooks;
