import type { Subpage } from '@/types/navigation';

const Automation: Subpage = {
  name: 'Automation & IaC',
  subpages: [
    {
      name: 'Linode CLI',
      path: '/cloud-providers/vps/linode/advanced/automation/linode-cli',
    },
    {
      name: 'Terraform on Linode',
      path: '/cloud-providers/vps/linode/advanced/automation/terraform',
    },
  ],
};

export default Automation;
