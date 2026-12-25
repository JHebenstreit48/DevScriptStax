import type { Subpage } from '@/types/navigation';

const WorkflowsCI: Subpage = {
  name: 'Workflows & CI',
  subpages: [
    {
      name: 'Deploy Contexts',
      path: '/netlify/advanced/workflows-ci/deploy-contexts',
    },
    {
      name: 'Monorepos',
      path: '/netlify/advanced/workflows-ci/monorepos',
    },
  ],
};

export default WorkflowsCI;
