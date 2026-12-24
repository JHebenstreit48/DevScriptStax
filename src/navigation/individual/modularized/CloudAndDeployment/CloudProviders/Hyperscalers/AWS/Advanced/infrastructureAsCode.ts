import type { Subpage } from '@/types/navigation';

const InfrastructureAsCode: Subpage = {
  name: 'Infrastructure as Code',
  subpages: [
    {
      name: 'CloudFormation',
      path: '/cloud-providers/hyperscalers/aws/advanced/iac/cloudformation',
    },
    {
      name: 'CDK',
      path: '/cloud-providers/hyperscalers/aws/advanced/iac/cdk',
    },
  ],
};

export default InfrastructureAsCode;
