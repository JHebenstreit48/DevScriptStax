import type { Subpage } from '@/types/navigation';

const NetworkingIAM: Subpage = {
  name: 'Networking & IAM Basics',
  subpages: [
    {
      name: 'VPC & Security Groups',
      path: '/cloud-providers/hyperscalers/alibaba-cloud/basics/networking-iam/vpc-and-security-groups',
    },
    {
      name: 'RAM (IAM)',
      path: '/cloud-providers/hyperscalers/alibaba-cloud/basics/networking-iam/ram-iam',
    },
  ],
};

export default NetworkingIAM;
