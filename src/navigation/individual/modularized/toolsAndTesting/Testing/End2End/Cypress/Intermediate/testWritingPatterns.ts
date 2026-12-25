import type { Subpage } from '@/types/navigation';

const TestWritingPatterns: Subpage = {
  name: 'Test Writing Patterns',
  subpages: [
    {
      name: 'Selectors & Assertions',
      path: '/testing/e2e/cypress/selectors',
    },
    {
      name: 'Handling UI Events',
      path: '/testing/e2e/cypress/ui-events',
    },
    {
      name: 'Working with Fixtures',
      path: '/testing/e2e/cypress/fixtures',
    },
    {
      name: 'Mocking API Responses',
      path: '/testing/e2e/cypress/mocking',
    },
    {
      name: 'Custom Cypress Commands',
      path: '/testing/e2e/cypress/custom-commands',
    },
  ],
};

export default TestWritingPatterns;
