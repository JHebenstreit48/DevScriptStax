import type { Subpage } from '@/types/navigation';

const Deploys: Subpage = {
  name: 'Deploys',
  subpages: [
    {
      name: 'Core Tools & VS Code',
      path: '/azure-functions/basics/deploys/core-tools-vscode',
    },
    {
      name: 'Regions & Scaling',
      path: '/azure-functions/basics/deploys/regions-scaling',
    },
  ],
};

export default Deploys;
