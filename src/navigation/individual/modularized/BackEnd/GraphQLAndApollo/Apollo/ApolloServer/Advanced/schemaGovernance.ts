import type { Subpage } from '@/types/navigation';

const SchemaGovernance: Subpage = {
  name: 'Schema Governance',
  subpages: [
    {
      name: 'Checks & Contracts',
      path: '/apollo/server/advanced/schema-governance/checks-contracts',
    },
    {
      name: 'Operation Registry',
      path: '/apollo/server/advanced/schema-governance/operation-registry',
    },
  ],
};

export default SchemaGovernance;
