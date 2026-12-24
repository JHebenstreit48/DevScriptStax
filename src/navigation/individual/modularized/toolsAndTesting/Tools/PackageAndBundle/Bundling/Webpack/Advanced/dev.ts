import type { Subpage } from '@/types/navigation';

const Dev: Subpage = {
  name: 'Dev & DX',
  subpages: [
    {
      name: 'Dev Server & HMR',
      path: '/tools/bundling/webpack/advanced/dev/hmr',
    },
    {
      name: 'Source Maps',
      path: '/tools/bundling/webpack/advanced/dev/source-maps',
    },
  ],
};

export default Dev;
