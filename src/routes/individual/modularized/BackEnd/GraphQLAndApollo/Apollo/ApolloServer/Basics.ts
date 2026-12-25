import { RouteObject } from "react-router-dom";

import Fundamentals from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Basics/Fundamentals';
import SchemaAndResolvers from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Basics/SchemaAndResolvers';
import ContextAndMW from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Basics/ContextAndMW';
import SchemaDelivery from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Basics/SchemaDelivery';

const ServerBasics: RouteObject[] = [
    ...Fundamentals,
    ...SchemaAndResolvers,
    ...ContextAndMW,
    ...SchemaDelivery,
];

export default ServerBasics;