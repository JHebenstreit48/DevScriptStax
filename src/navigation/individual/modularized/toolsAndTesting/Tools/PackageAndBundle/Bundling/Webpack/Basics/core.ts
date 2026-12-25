import type { Subpage } from '@/types/navigation';

const Core: Subpage = {
  name: 'Core Build',
  subpages: [
    {
      name: 'Entry & Output',
      path: '/tools/bundling/webpack/basics/core/entry-output',
    },
    {
      name: 'Loaders',
      path: '/tools/bundling/webpack/basics/core/loaders',
    },
  ],
};

export default Core;
