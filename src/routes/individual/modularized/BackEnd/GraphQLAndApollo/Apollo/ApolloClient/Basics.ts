import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Basics/Fundamentals';
import Queries from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Basics/Queries';
import Mutations from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Basics/Mutations';
import CacheBasics from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Basics/CacheBasics';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Queries,
  ...Mutations,
  ...CacheBasics,
];

export default Basics;
