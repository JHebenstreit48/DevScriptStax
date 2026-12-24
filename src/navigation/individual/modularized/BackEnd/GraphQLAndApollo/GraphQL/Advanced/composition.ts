import type { Subpage } from '@/types/navigation';

const Composition: Subpage = {
  name: 'Composition',
  subpages: [
    {
      name: 'Federation Concepts',
      path: '/graphql/advanced/composition/federation-concepts',
    },
    {
      name: 'Schema Stitching Concepts',
      path: '/graphql/advanced/composition/schema-stitching',
    },
  ],
};

export default Composition;
