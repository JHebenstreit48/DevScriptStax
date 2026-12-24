import type { Subpage } from '@/types/navigation';

const IAM: Subpage = {
  name: 'IAM & Security Basics',
  subpages: [
    {
      name: 'IAM Roles & Members',
      path: '/cloud-providers/hyperscalers/google-cloud/basics/iam/roles-and-members',
    },
    {
      name: 'Service Accounts',
      path: '/cloud-providers/hyperscalers/google-cloud/basics/iam/service-accounts',
    },
  ],
};

export default IAM;
