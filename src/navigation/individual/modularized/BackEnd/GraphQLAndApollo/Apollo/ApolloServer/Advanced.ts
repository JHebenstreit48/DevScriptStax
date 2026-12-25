import type { Subpage } from '@/types/navigation';

import PersistedQueries from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/persistedQueries';
import SubscriptionsTransport from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/subscriptionsTransport';
import DataSourceIntegrations from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/datasourceIntegrations';
import PluginsLifecycle from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/pluginsLifecycle';
import CacheHints from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/cacheHints';
import Observability from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/observability';
import SchemaGovernance from '@/navigation/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/schemaGovernance';

const ServerAdvanced: Subpage = {
  name: 'Advanced',
  subpages: [
    PersistedQueries,
    SubscriptionsTransport,
    DataSourceIntegrations,
    PluginsLifecycle,
    CacheHints,
    Observability,
    SchemaGovernance,
  ],
};

export default ServerAdvanced;
