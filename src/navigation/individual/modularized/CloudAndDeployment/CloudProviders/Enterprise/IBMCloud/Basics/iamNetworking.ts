import type { Subpage } from '@/types/navigation';

const IAMNetworking: Subpage = {
  name: 'IAM & Networking Basics',
  subpages: [
    {
      name: 'IAM Users & Access Groups',
      path: '/cloud-providers/enterprise/ibm-cloud/basics/iam-networking/iam-users-and-access-groups',
    },
    {
      name: 'VPC & Security Groups',
      path: '/cloud-providers/enterprise/ibm-cloud/basics/iam-networking/vpc-and-security-groups',
    },
  ],
};

export default IAMNetworking;
