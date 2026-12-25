import type { Subpage } from '@/types/navigation';

const Authoring: Subpage = {
  name: 'Authoring',
  subpages: [
    {
      name: 'Assertions & Expectations',
      path: '/testing/unit/phpunit/basics/authoring/assertions-expectations',
    },
    {
      name: 'Data Providers',
      path: '/testing/unit/phpunit/basics/authoring/data-providers',
    },
  ],
};

export default Authoring;
