import type { Subpage } from '@/types/navigation';

const Panels: Subpage = {
  name: 'Panels',
  subpages: [
    {
      name: 'Elements & Styles',
      path: '/chrome-devtools/basics/panels/elements-and-styles',
    },
    {
      name: 'Console & Sources',
      path: '/chrome-devtools/basics/panels/console-and-sources',
    },
  ],
};

export default Panels;
