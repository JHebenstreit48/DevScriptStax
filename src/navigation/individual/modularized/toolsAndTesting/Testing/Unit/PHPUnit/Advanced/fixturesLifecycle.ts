import type { Subpage } from '@/types/navigation';

const FixturesLifecycle: Subpage = {
  name: 'Fixtures & Lifecycle',
  subpages: [
    {
      name: 'setUp/tearDown',
      path: '/testing/unit/phpunit/advanced/fixtures-lifecycle/setup-teardown',
    },
    {
      name: 'TestCase Patterns',
      path: '/testing/unit/phpunit/advanced/fixtures-lifecycle/testcase-patterns',
    },
  ],
};

export default FixturesLifecycle;
