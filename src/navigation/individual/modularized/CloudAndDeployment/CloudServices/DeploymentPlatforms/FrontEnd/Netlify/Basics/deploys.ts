import type { Subpage } from '@/types/navigation';

const Deploys: Subpage = {
  name: 'Deploys',
  subpages: [
    {
      name: 'Deploy Previews & Branches',
      path: '/cloud-services/deployment/front-end/netlify/basics/deploys/previews-branches',
    },
    {
      name: 'Rollbacks & Locks',
      path: '/cloud-services/deployment/front-end/netlify/basics/deploys/rollbacks-locks',
    },
  ],
};

export default Deploys;
