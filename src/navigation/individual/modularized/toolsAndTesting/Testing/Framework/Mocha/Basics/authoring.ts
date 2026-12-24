import type { Subpage } from '@/types/navigation';

const Authoring: Subpage = {
  name: 'Authoring',
  subpages: [
    {
      name: 'Suites & Cases',
      path: '/testing/framework/mocha/basics/authoring/suites-cases',
    },
    {
      name: 'Hooks',
      path: '/testing/framework/mocha/basics/authoring/hooks',
    },
    {
      name: 'Async Patterns',
      path: '/testing/framework/mocha/basics/authoring/async-patterns',
    },
  ],
};

export default Authoring;
