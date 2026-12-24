import type { Subpage } from '@/types/navigation';

const CIDebug: Subpage = {
  name: 'CI & Debug',
  subpages: [
    {
      name: 'CI Integration',
      path: '/testing/framework/vitest/advanced/ci-debug/ci-integration',
    },
    {
      name: 'Debugging',
      path: '/testing/framework/vitest/advanced/ci-debug/debugging',
    },
  ],
};

export default CIDebug;
