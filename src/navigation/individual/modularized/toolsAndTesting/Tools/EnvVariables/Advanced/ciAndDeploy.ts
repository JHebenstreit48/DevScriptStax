import type { Subpage } from '@/types/navigation';

const CIAndDeploy: Subpage = {
  name: 'CI/CD & Deploy',
  subpages: [
    {
      name: 'CI Providers',
      path: '/environment/advanced/ci-and-deploy/ci-providers',
    },
    {
      name: 'Per-Environment Config',
      path: '/environment/advanced/ci-and-deploy/per-environment-config',
    },
  ],
};

export default CIAndDeploy;
