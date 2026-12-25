import { RouteObject } from "react-router-dom";

import PersistedQueries from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/PersistedQueries';
import SubscriptionsTransport from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/SubscriptionsTransport';
import DataSourceIntegrations from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/DataSourceIntegrations';
import PluginsAndLifecycle from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/PluginsAndLifecycle';
import CacheAndHints from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/CacheAndHints';
import Observability from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/Observability';
import SchemaGovernance from '@/routes/individual/modularized/BackEnd/GraphQLAndApollo/Apollo/ApolloServer/Advanced/SchemaGovernance';

const ServerAdvanced: RouteObject[] = [
    ...PersistedQueries,
    ...SubscriptionsTransport,
    ...DataSourceIntegrations,
    ...PluginsAndLifecycle,
    ...CacheAndHints,
    ...Observability,
    ...SchemaGovernance,
];

export default ServerAdvanced;