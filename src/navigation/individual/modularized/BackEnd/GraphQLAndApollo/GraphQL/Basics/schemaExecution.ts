import type { Subpage } from '@/types/navigation';

const SchemaExecution: Subpage = {
  name: 'Schema & Execution',
  subpages: [
    {
      name: 'Schema',
      path: '/graphql/basics/schema-execution/schema',
    },
    {
      name: 'Resolvers',
      path: '/graphql/basics/schema-execution/resolvers',
    },
  ],
};

export default SchemaExecution;
