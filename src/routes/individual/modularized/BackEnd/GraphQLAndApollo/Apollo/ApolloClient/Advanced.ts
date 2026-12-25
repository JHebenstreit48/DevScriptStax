import { RouteObject } from 'react-router-dom';

import LinkStack from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced/LinkStack';
import CacheAndPolicies from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced/CacheAndPolicies';
import Pagination from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced/Pagination';
import ErrorsAndRetry from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced/ErrorsAndRetry';
import SubscriptionsTransport from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced/SubscriptionsTransport';
import Tooling from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced/Tooling';

const Advanced: RouteObject[] = [
  ...LinkStack,
  ...CacheAndPolicies,
  ...Pagination,
  ...ErrorsAndRetry,
  ...SubscriptionsTransport,
  ...Tooling,
];

export default Advanced;
