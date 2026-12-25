import type { Subpage } from '@/types/navigation';

const CICD: Subpage = {
  name: 'CI/CD & Previews',
  subpages: [
    {
      name: 'Git Integrations',
      path: '/render/advanced/ci-cd/git-integrations',
    },
    {
      name: 'Preview Environments',
      path: '/render/advanced/ci-cd/preview-environments',
    },
  ],
};

export default CICD;
