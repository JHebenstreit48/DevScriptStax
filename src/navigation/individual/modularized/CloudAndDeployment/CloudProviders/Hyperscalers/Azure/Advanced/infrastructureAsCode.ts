import type { Subpage } from '@/types/navigation';

const InfrastructureAsCode: Subpage = {
  name: 'Infrastructure as Code',
  subpages: [
    {
      name: 'ARM Templates & Bicep',
      path: '/cloud-providers/hyperscalers/azure/advanced/iac/arm-and-bicep',
    },
    {
      name: 'Terraform on Azure',
      path: '/cloud-providers/hyperscalers/azure/advanced/iac/terraform-on-azure',
    },
  ],
};

export default InfrastructureAsCode;
