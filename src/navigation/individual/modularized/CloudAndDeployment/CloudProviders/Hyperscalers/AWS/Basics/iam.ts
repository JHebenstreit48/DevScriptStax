import type { Subpage } from '@/types/navigation';

const IAM: Subpage = {
  name: 'IAM & Security Basics',
  subpages: [
    {
      name: 'Users, Groups & Roles',
      path: '/cloud-providers/hyperscalers/aws/basics/iam/users-groups-roles',
    },
    {
      name: 'Policies & Permissions',
      path: '/cloud-providers/hyperscalers/aws/basics/iam/policies-and-permissions',
    },
  ],
};

export default IAM;
