import type { Subpage } from '@/types/navigation';

import ApolloClient from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient';
import ApolloServer from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer';

const Apollo: Subpage = {
  name: 'Apollo',
  subpages: [
    ApolloClient,
    ApolloServer,
  ],
};

export default Apollo;
