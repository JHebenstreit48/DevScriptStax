import type { Subpage } from '@/types/navigation';

import LinkStack from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced/linkStack';
import CachePolicies from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced/cachePolicies';
import Pagination from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced/pagination';
import ErrorsRetry from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced/errorsRetry';
import SubscriptionsTransport from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced/subscriptionsTransport';
import Tooling from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloClient/Advanced/tooling';

const ClientAdvanced: Subpage = {
  name: 'Advanced',
  subpages: [
    LinkStack,
    CachePolicies,
    Pagination,
    ErrorsRetry,
    SubscriptionsTransport,
    Tooling,
  ],
};

export default ClientAdvanced;
