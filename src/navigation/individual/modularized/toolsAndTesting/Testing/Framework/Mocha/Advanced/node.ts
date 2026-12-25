import type { Subpage } from '@/types/navigation';

const Node: Subpage = {
  name: 'Node Integration',
  subpages: [
    {
      name: 'ESM vs CJS',
      path: '/testing/framework/mocha/advanced/node/esm-vs-cjs',
    },
    {
      name: 'CLI Flags & Process',
      path: '/testing/framework/mocha/advanced/node/cli-flags-process',
    },
  ],
};

export default Node;
