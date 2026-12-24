import type { Subpage } from '@/types/navigation';

const SchemaDelivery: Subpage = {
  name: 'Schema Delivery',
  subpages: [
    {
      name: 'SDL Files',
      path: '/apollo/server/basics/schema-delivery/sdl-files',
    },
    {
      name: 'Code-First',
      path: '/apollo/server/basics/schema-delivery/code-first',
    },
  ],
};

export default SchemaDelivery;
