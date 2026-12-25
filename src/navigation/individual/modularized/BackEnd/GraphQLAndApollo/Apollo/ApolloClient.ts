import type { Subpage } from '@/types/navigation';

import ClientBasics from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Basics';
import ClientAdvanced from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced';

const ApolloClient: Subpage = {
  name: 'Apollo Client',
  subpages: [
    ClientBasics,
    ClientAdvanced,
  ],
};

export default ApolloClient;
