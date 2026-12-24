import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/GraphQL/Basics/fundamentals';
import Operations from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/GraphQL/Basics/operations';
import SchemaExecution from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/GraphQL/Basics/schemaExecution';
import RealTime from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/GraphQL/Basics/realTime';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Operations,
    SchemaExecution,
    RealTime,
  ],
};

export default Basics;
