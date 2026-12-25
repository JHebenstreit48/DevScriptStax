import type { Subpage } from '@/types/navigation';

const Compose: Subpage = {
  name: 'Compose Advanced',
  subpages: [
    {
      name: 'Profiles & Overrides',
      path: '/tools/containerization/docker/advanced/compose/profiles-overrides',
    },
    {
      name: 'Prod Deploy & Env Files',
      path: '/tools/containerization/docker/advanced/compose/prod-env',
    },
  ],
};

export default Compose;
