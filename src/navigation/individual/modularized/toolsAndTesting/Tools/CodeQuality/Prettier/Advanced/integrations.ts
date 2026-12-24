import type { Subpage } from '@/types/navigation';

const Integrations: Subpage = {
  name: 'Integrations',
  subpages: [
    {
      name: 'ESLint Integration',
      path: '/prettier/advanced/integrations/eslint-integration',
    },
    {
      name: 'Husky & Lint-Staged',
      path: '/prettier/advanced/integrations/husky-lint-staged',
    },
  ],
};

export default Integrations;
