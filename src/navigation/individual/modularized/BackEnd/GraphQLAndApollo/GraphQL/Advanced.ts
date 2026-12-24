import type { Subpage } from '@/types/navigation';

import SchemaDesign from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/GraphQL/Advanced/schemaDesign';
import Directives from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/GraphQL/Advanced/directives';
import Performance from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/GraphQL/Advanced/performance';
import Composition from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/GraphQL/Advanced/composition';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    SchemaDesign,
    Directives,
    Performance,
    Composition,
  ],
};

export default Advanced;
