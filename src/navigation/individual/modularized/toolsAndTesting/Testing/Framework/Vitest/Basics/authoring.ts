import type { Subpage } from '@/types/navigation';

const Authoring: Subpage = {
  name: 'Authoring',
  subpages: [
    {
      name: 'Matchers & Assertions',
      path: '/testing/framework/vitest/basics/authoring/matchers-assertions',
    },
    {
      name: 'Async Testing',
      path: '/testing/framework/vitest/basics/authoring/async-testing',
    },
  ],
};

export default Authoring;
