import type { Subpage } from '@/types/navigation';

const InfrastructureAsCode: Subpage = {
  name: 'Infrastructure as Code',
  subpages: [
    {
      name: 'Deployment Manager',
      path: '/cloud-providers/hyperscalers/google-cloud/advanced/iac/deployment-manager',
    },
    {
      name: 'Terraform on GCP',
      path: '/cloud-providers/hyperscalers/google-cloud/advanced/iac/terraform-on-gcp',
    },
  ],
};

export default InfrastructureAsCode;
