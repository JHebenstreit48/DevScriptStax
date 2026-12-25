import type { Subpage } from '@/types/navigation';

const Workflows: Subpage = {
  name: 'Workflows',
  subpages: [
    {
      name: 'CI/CD & CLI',
      path: '/akamai-edgeworkers/advanced/workflows/ci-cd-cli',
    },
    {
      name: 'Canary & A/B',
      path: '/akamai-edgeworkers/advanced/workflows/canary-ab',
    },
  ],
};

export default Workflows;
