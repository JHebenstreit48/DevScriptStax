import type { Subpage } from '@/types/navigation';

const Workspaces: Subpage = {
  name: 'Workspaces',
  subpages: [
    {
      name: 'Collections',
      path: '/tools/api/postman/basics/workspaces/collections',
    },
    {
      name: 'Sharing',
      path: '/tools/api/postman/basics/workspaces/sharing',
    },
  ],
};

export default Workspaces;
