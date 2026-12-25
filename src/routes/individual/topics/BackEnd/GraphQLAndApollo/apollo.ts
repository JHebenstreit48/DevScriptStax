import { RouteObject } from "react-router-dom";

import ServerBasics from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Basics';
import ServerAdvanced from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced';
import ApolloClient from '@/routes/individual/topics/BackEnd/GraphQLAndApollo/Apollo/apolloClient';

const Apollo: RouteObject[] = [
    // Apollo Server Start
    ...ServerBasics,
    ...ServerAdvanced,
    // Apollo Server End

    // Apollo Client Start

    // Apollo Client End
    ...ApolloClient,
];

export default Apollo;