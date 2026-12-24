import type { Subpage } from '@/types/navigation';

const NetworkingSecurity: Subpage = {
  name: 'Networking & Security',
  subpages: [
    {
      name: 'VPC Access',
      path: '/aws-lambda/advanced/networking-security/vpc-access',
    },
    {
      name: 'IAM Roles & Policies',
      path: '/aws-lambda/advanced/networking-security/iam-roles-policies',
    },
  ],
};

export default NetworkingSecurity;
