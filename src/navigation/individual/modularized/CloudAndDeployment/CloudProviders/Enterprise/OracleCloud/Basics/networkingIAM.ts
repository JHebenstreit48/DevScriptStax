import type { Subpage } from '@/types/navigation';

const NetworkingIAM: Subpage = {
  name: 'Networking & IAM Basics',
  subpages: [
    {
      name: 'VCN & Subnets',
      path: '/cloud-providers/enterprise/oracle-cloud/basics/networking-iam/vcn-and-subnets',
    },
    {
      name: 'IAM Policies & Compartments',
      path: '/cloud-providers/enterprise/oracle-cloud/basics/networking-iam/iam-policies-and-compartments',
    },
  ],
};

export default NetworkingIAM;
