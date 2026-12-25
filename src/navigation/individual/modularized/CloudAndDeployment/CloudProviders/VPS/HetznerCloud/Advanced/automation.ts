import type { Subpage } from '@/types/navigation';

const Automation: Subpage = {
  name: 'Automation & IaC',
  subpages: [
    {
      name: 'hcloud CLI',
      path: '/cloud-providers/vps/hetzner-cloud/advanced/automation/hcloud-cli',
    },
    {
      name: 'Terraform on Hetzner',
      path: '/cloud-providers/vps/hetzner-cloud/advanced/automation/terraform',
    },
  ],
};

export default Automation;
