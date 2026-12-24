import type { Subpage } from '@/types/navigation';

const Serverless: Subpage = {
  name: 'Serverless & Functions',
  subpages: [
    {
      name: 'Serverless Functions',
      path: '/cloud-providers/vps/scaleway/advanced/serverless/serverless-functions',
    },
    {
      name: 'Serverless Containers',
      path: '/cloud-providers/vps/scaleway/advanced/serverless/serverless-containers',
    },
  ],
};

export default Serverless;
