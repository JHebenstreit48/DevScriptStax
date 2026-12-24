import type { Subpage } from '@/types/navigation';

const IAM: Subpage = {
  name: 'IAM & Security Basics',
  subpages: [
    {
      name: 'Azure AD & RBAC',
      path: '/cloud-providers/hyperscalers/azure/basics/iam/azure-ad-and-rbac',
    },
    {
      name: 'Managed Identities',
      path: '/cloud-providers/hyperscalers/azure/basics/iam/managed-identities',
    },
  ],
};

export default IAM;
