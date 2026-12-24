import type { Subpage } from '@/types/navigation';

const ViteModules: Subpage = {
  name: 'Vite & Modules',
  subpages: [
    {
      name: 'Vite Config',
      path: '/testing/framework/vitest/advanced/vite-modules/vite-config',
    },
    {
      name: 'Aliases & ESM',
      path: '/testing/framework/vitest/advanced/vite-modules/aliases-esm',
    },
  ],
};

export default ViteModules;
