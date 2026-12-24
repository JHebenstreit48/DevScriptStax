import type { Subpage } from '@/types/navigation';

const CorePlugins: Subpage = {
  name: 'Core Plugins',
  subpages: [
    {
      name: 'Autoprefixer',
      path: '/css/tools/postprocessors/postcss/basics/core-plugins/autoprefixer',
    },
    {
      name: 'preset-env & Nesting',
      path: '/css/tools/postprocessors/postcss/basics/core-plugins/preset-env-and-nesting',
    },
  ],
};

export default CorePlugins;
