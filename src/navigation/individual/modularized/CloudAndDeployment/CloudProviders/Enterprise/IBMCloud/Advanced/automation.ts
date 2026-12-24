import type { Subpage } from '@/types/navigation';

const Automation: Subpage = {
  name: 'Automation & IaC',
  subpages: [
    {
      name: 'IBM Cloud CLI',
      path: '/cloud-providers/enterprise/ibm-cloud/advanced/automation/ibm-cloud-cli',
    },
    {
      name: 'Terraform on IBM Cloud',
      path: '/cloud-providers/enterprise/ibm-cloud/advanced/automation/terraform',
    },
  ],
};

export default Automation;
