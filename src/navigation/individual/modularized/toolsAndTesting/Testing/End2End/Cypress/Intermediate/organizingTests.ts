import type { Subpage } from '@/types/navigation';

const OrganizingTests: Subpage = {
  name: 'Organizing Tests',
  subpages: [
    {
      name: 'Test Hooks (before, after, each)',
      path: '/testing/e2e/cypress/hooks',
    },
    {
      name: 'Test Suites & Structure',
      path: '/testing/e2e/cypress/suites',
    },
    {
      name: 'Using Tags and Filters',
      path: '/testing/e2e/cypress/tags',
    },
  ],
};

export default OrganizingTests;
