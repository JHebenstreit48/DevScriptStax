import type { Subpage } from '@/types/navigation';

const CachePolicies: Subpage = {
  name: 'Cache & Policies',
  subpages: [
    {
      name: 'Fetch Policies',
      path: '/apollo/client/advanced/cache-policies/fetch-policies',
    },
    {
      name: 'Field Policies',
      path: '/apollo/client/advanced/cache-policies/field-policies',
    },
  ],
};

export default CachePolicies;
