import type { Subpage } from '@/types/navigation';

const CIDebug: Subpage = {
  name: 'CI & Debug',
  subpages: [
    {
      name: 'CI Integration',
      path: '/testing/unit/phpunit/advanced/ci-debug/ci-integration',
    },
    {
      name: 'Debugging',
      path: '/testing/unit/phpunit/advanced/ci-debug/debugging',
    },
  ],
};

export default CIDebug;
