import { RouteObject } from 'react-router-dom';

import ScalabilityAndReplication from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Advanced/ScalabilityAndReplication';
import SecurityAndCompliance from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Advanced/SecurityAndCompliance';
import ConsistencyDurabilityAndTransactions from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Advanced/ConsistencyDurabilityAndTransactions';
import OperationsAtScale from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Advanced/OperationsAtScale';
import StorageEngineAndInternals from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Advanced/StorageEngineAndInternals';
import ChangeStreamsAndEvents from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Advanced/ChangeStreamsAndEvents';
import DataLifecycleAndGovernance from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Advanced/DataLifecycleAndGovernance';
import GlobalAndMultiRegion from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Advanced/GlobalAndMultiRegion';
import IndexingAndQueryPlanner from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Advanced/IndexingAndQueryPlanner';
import TimeSeriesAndSpecialized from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Advanced/TimeSeriesAndSpecialized';
import AggregationAndSearch from '@/routes/individual/modularized/BackEnd/Databases/MongoDB/Advanced/AggregationAndSearch';

const Advanced: RouteObject[] = [
  ...ScalabilityAndReplication,
  ...SecurityAndCompliance,
  ...ConsistencyDurabilityAndTransactions,
  ...OperationsAtScale,
  ...StorageEngineAndInternals,
  ...ChangeStreamsAndEvents,
  ...DataLifecycleAndGovernance,
  ...GlobalAndMultiRegion,
  ...IndexingAndQueryPlanner,
  ...TimeSeriesAndSpecialized,
  ...AggregationAndSearch,
];

export default Advanced;
