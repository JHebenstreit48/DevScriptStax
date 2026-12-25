import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Basics';
import Advanced from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced';

const ApolloClient: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default ApolloClient;
