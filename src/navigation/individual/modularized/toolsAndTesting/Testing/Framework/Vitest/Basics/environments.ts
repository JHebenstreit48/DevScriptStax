import type { Subpage } from '@/types/navigation';

const Environments: Subpage = {
  name: 'Environments',
  subpages: [
    {
      name: 'node & jsdom',
      path: '/testing/framework/vitest/basics/environments/node-jsdom',
    },
    {
      name: 'happy-dom & Web APIs',
      path: '/testing/framework/vitest/basics/environments/happy-dom-webapis',
    },
  ],
};

export default Environments;
