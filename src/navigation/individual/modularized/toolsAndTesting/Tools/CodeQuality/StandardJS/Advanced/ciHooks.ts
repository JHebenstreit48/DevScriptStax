import type { Subpage } from '@/types/navigation';

const CIHooks: Subpage = {
  name: 'CI & Hooks',
  subpages: [
    {
      name: 'Husky & lint-staged',
      path: '/standardjs/advanced/ci-hooks/husky-lint-staged',
    },
    {
      name: 'Pipelines',
      path: '/standardjs/advanced/ci-hooks/pipelines',
    },
  ],
};

export default CIHooks;
