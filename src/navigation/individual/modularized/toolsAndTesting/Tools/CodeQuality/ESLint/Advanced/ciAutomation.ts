import type { Subpage } from '@/types/navigation';

const CIAutomation: Subpage = {
  name: 'CI & Automation',
  subpages: [
    {
      name: 'CI/CD Pipelines',
      path: '/eslint/advanced/ci-automation/ci-cd-pipelines',
    },
    {
      name: 'Monorepos',
      path: '/eslint/advanced/ci-automation/monorepos',
    },
  ],
};

export default CIAutomation;
