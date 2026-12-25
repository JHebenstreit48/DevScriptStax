import type { Subpage } from '@/types/navigation';

import ServerBasics from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Basics';
import ServerAdvanced from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced';

const ApolloServer: Subpage = {
  name: 'Apollo Server',
  subpages: [
    ServerBasics,
    ServerAdvanced,
  ],
};

export default ApolloServer;
