import type { Subpage } from '@/types/navigation';

const Automation: Subpage = {
  name: 'Automation',
  subpages: [
    {
      name: 'Scaleway CLI',
      path: '/cloud-providers/vps/scaleway/advanced/automation/scaleway-cli',
    },
    {
      name: 'Terraform on Scaleway',
      path: '/cloud-providers/vps/scaleway/advanced/automation/terraform',
    },
  ],
};

export default Automation;
