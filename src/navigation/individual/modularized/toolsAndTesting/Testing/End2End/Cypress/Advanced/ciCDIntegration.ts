import type { Subpage } from '@/types/navigation';

const CICDIntegration: Subpage = {
  name: 'CI/CD Integration',
  subpages: [
    {
      name: 'Cypress & Continuous Integration',
      path: '/testing/e2e/cypress/ci-integration',
    },
    {
      name: 'Using Cypress with CircleCI',
      path: '/testing/e2e/cypress/circleci',
    },
    {
      name: 'GitHub Actions & Other Runners',
      path: '/testing/e2e/cypress/github-actions',
    },
  ],
};

export default CICDIntegration;
