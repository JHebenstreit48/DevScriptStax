import type { Subpage } from '@/types/navigation';

const MiddlewareAsync: Subpage = {
  name: 'Middleware & Async',
  subpages: [
    {
      name: 'Middleware Concepts',
      path: '/redux/intermediate/middleware-async/middleware-concepts',
    },
    {
      name: 'Async with Thunks',
      path: '/redux/intermediate/middleware-async/async-thunks',
    },
    {
      name: 'Writing Middleware',
      path: '/redux/intermediate/middleware-async/writing-middleware',
    },
    {
      name: 'Enhancers & Composition',
      path: '/redux/intermediate/middleware-async/enhancers-and-composition',
    },
    {
      name: 'DevTools',
      path: '/redux/intermediate/middleware-async/devtools',
    },
  ],
};

export default MiddlewareAsync;
