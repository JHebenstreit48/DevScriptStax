import type { Subpage } from '@/types/navigation';

const Fundamentals: Subpage = {
  name: 'Fundamentals',
  subpages: [
    {
      name: 'Introduction',
      path: '/authorization/basics/fundamentals/introduction',
    },
    {
      name: 'RBAC',
      path: '/authorization/basics/fundamentals/rbac',
    },
    {
      name: 'PBAC',
      path: '/authorization/basics/fundamentals/pbac',
    },
    {
      name: 'JWT / Claims',
      path: '/authorization/basics/fundamentals/jwt',
    },
    {
      name: 'OAuth Scopes',
      path: '/authorization/basics/fundamentals/oauth-scopes',
    },
  ],
};

export default Fundamentals;
