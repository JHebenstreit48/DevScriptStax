import type { Subpage } from '@/types/navigation';

const SchemaResolvers: Subpage = {
  name: 'Schema & Resolvers',
  subpages: [
    {
      name: 'Schema',
      path: '/apollo/server/basics/schema-resolvers/schema',
    },
    {
      name: 'Resolvers',
      path: '/apollo/server/basics/schema-resolvers/resolvers',
    },
  ],
};

export default SchemaResolvers;
