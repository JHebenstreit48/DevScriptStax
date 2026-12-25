import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Basics/fundamentals';
import SchemaResolvers from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Basics/schemaResolvers';
import ContextMW from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Basics/contextMW';
import SchemaDelivery from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Basics/schemaDelivery';

const ServerBasics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    SchemaResolvers,
    ContextMW,
    SchemaDelivery,
  ],
};

export default ServerBasics;
