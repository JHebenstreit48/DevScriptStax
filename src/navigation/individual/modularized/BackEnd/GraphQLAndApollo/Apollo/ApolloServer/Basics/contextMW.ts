import type { Subpage } from '@/types/navigation';

const ContextMW: Subpage = {
  name: 'Context & MW',
  subpages: [
    {
      name: 'Context',
      path: '/apollo/server/basics/context-mw/context',
    },
    {
      name: 'Middleware',
      path: '/apollo/server/basics/context-mw/middleware',
    },
  ],
};

export default ContextMW;
