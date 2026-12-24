import type { Subpage } from '@/types/navigation';

const TestOptimization: Subpage = {
  name: 'Test Optimization',
  subpages: [
    {
      name: 'Parallel Test Execution',
      path: '/testing/e2e/cypress/parallel-execution',
    },
    {
      name: 'Performance Testing with Cypress',
      path: '/testing/e2e/cypress/performance',
    },
    {
      name: 'Best Practices in Cypress',
      path: '/testing/e2e/cypress/best-practices',
    },
  ],
};

export default TestOptimization;
