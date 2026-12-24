import type { Subpage } from '@/types/navigation';

const ConfigBasics: Subpage = {
  name: 'Config Basics',
  subpages: [
    {
      name: 'vite.config',
      path: '/vite/basics/config-basics/vite-config',
    },
    {
      name: 'Path Aliases',
      path: '/vite/basics/config-basics/path-aliases',
    },
  ],
};

export default ConfigBasics;
