import type { Subpage } from '@/types/navigation';

const Automation: Subpage = {
  name: 'Automation & IaC',
  subpages: [
    {
      name: 'doctl CLI',
      path: '/cloud-providers/vps/digitalocean/advanced/automation/doctl-cli',
    },
    {
      name: 'Terraform on DigitalOcean',
      path: '/cloud-providers/vps/digitalocean/advanced/automation/terraform',
    },
  ],
};

export default Automation;
