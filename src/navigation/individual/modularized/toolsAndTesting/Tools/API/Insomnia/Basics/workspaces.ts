import type { Subpage } from '@/types/navigation';

const Workspaces: Subpage = {
  name: 'Workspaces',
  subpages: [
    {
      name: 'Structure',
      path: '/tools/api/insomnia/basics/workspaces/structure',
    },
    {
      name: 'Sharing',
      path: '/tools/api/insomnia/basics/workspaces/sharing',
    },
  ],
};

export default Workspaces;
