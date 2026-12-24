import type { Subpage } from '@/types/navigation';

const Plugins: Subpage = {
  name: 'Plugins',
  subpages: [
    {
      name: 'Common Plugins',
      path: '/tools/bundling/webpack/basics/plugins/common',
    },
    {
      name: 'HTML & Assets',
      path: '/tools/bundling/webpack/basics/plugins/html-assets',
    },
  ],
};

export default Plugins;
