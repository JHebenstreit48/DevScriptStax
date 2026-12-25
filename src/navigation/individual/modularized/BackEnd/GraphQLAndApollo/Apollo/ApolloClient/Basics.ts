import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Basics/fundamentals';
import Queries from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Basics/queries';
import Mutations from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Basics/mutations';
import Cache from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Basics/cache';

const ClientBasics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Queries,
    Mutations,
    Cache,
  ],
};

export default ClientBasics;
