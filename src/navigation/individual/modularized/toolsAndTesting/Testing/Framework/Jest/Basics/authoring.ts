import type { Subpage } from '@/types/navigation';

const Authoring: Subpage = {
  name: 'Authoring',
  subpages: [
    {
      name: 'Matchers & Assertions',
      path: '/testing/framework/jest/basics/authoring/matchers-assertions',
    },
    {
      name: 'Async Testing',
      path: '/testing/framework/jest/basics/authoring/async-testing',
    },
  ],
};

export default Authoring;
