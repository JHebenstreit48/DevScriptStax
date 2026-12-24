import type { Subpage } from '@/types/navigation';

const AdvancedScenarios: Subpage = {
  name: 'Advanced Scenarios',
  subpages: [
    {
      name: 'Multi-Domain Testing',
      path: '/testing/e2e/cypress/multidomain',
    },
    {
      name: 'File Uploads & Downloads',
      path: '/testing/e2e/cypress/file-uploads',
    },
    {
      name: 'Working with iframes',
      path: '/testing/e2e/cypress/iframes',
    },
  ],
};

export default AdvancedScenarios;
