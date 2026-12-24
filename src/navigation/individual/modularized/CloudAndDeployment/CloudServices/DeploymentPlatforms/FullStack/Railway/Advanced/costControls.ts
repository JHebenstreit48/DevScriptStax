import type { Subpage } from '@/types/navigation';

const CostControls: Subpage = {
  name: 'Cost Controls',
  subpages: [
    {
      name: 'Usage Caps',
      path: '/railway/advanced/cost-controls/usage-caps',
    },
    {
      name: 'Projects & Teams',
      path: '/railway/advanced/cost-controls/projects-teams',
    },
  ],
};

export default CostControls;
