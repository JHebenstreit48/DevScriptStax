import type { Subpage } from '@/types/navigation';

const Concepts: Subpage = {
  name: 'Advanced Concepts',
  subpages: [
    {
      name: 'Tree Shaking',
      path: '/tools/bundling/webpack/advanced/concepts/tree-shaking',
    },
    {
      name: 'Module Federation',
      path: '/tools/bundling/webpack/advanced/concepts/module-federation',
    },
  ],
};

export default Concepts;
