import type { Subpage } from '@/types/navigation';

const Deployment: Subpage = {
  name: 'Deployment',
  subpages: [
    {
      name: 'StackScripts',
      path: '/cloud-providers/vps/linode/advanced/deployment/stackscripts',
    },
    {
      name: 'Marketplace Apps',
      path: '/cloud-providers/vps/linode/advanced/deployment/marketplace-apps',
    },
  ],
};

export default Deployment;
