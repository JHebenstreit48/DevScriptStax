import type { Subpage } from '@/types/navigation';

const Integration: Subpage = {
  name: 'Integration',
  subpages: [
    {
      name: 'With Webpack',
      path: '/tools/bundling/babel/advanced/integration/webpack',
    },
    {
      name: 'With Jest',
      path: '/tools/bundling/babel/advanced/integration/jest',
    },
  ],
};

export default Integration;
