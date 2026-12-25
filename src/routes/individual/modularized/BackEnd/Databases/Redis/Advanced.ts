import { RouteObject } from 'react-router-dom';

import Persistence from '@/routes/individual/modularized/BackEnd/Databases/Redis/Advanced/Persistence';
import PerformanceAndMemory from '@/routes/individual/modularized/BackEnd/Databases/Redis/Advanced/PerformanceAndMemory';
import ClusteringAndHA from '@/routes/individual/modularized/BackEnd/Databases/Redis/Advanced/ClusteringAndHA';
import MessagingAndStreams from '@/routes/individual/modularized/BackEnd/Databases/Redis/Advanced/MessagingAndStreams';
import SecurityAndOps from '@/routes/individual/modularized/BackEnd/Databases/Redis/Advanced/SecurityAndOps';

const Advanced: RouteObject[] = [
  ...Persistence,
  ...PerformanceAndMemory,
  ...ClusteringAndHA,
  ...MessagingAndStreams,
  ...SecurityAndOps,
];

export default Advanced;
