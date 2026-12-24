import type { Subpage } from '@/types/navigation';

const Automation: Subpage = {
  name: 'Automation & IaC',
  subpages: [
    {
      name: 'OCI CLI',
      path: '/cloud-providers/enterprise/oracle-cloud/advanced/automation/oci-cli',
    },
    {
      name: 'Terraform on OCI',
      path: '/cloud-providers/enterprise/oracle-cloud/advanced/automation/terraform',
    },
  ],
};

export default Automation;
