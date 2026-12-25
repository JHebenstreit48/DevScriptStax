import type { Subpage } from '@/types/navigation';

const Blueprints: Subpage = {
  name: 'Blueprints',
  subpages: [
    {
      name: 'render.yaml',
      path: '/render/advanced/blueprints/render-yaml',
    },
    {
      name: 'Monorepos & Multi-Service',
      path: '/render/advanced/blueprints/monorepos',
    },
  ],
};

export default Blueprints;
