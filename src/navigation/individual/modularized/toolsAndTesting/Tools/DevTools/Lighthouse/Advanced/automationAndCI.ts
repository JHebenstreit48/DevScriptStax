import type { Subpage } from '@/types/navigation';

const AutomationAndCI: Subpage = {
  name: 'Automation & CI',
  subpages: [
    {
      name: 'CLI & JSON Exports',
      path: '/lighthouse/cli-and-json',
    },
    {
      name: 'CI/CD Integration (Netlify / GitHub Actions)',
      path: '/lighthouse/ci-integration',
    },
  ],
};

export default AutomationAndCI;
