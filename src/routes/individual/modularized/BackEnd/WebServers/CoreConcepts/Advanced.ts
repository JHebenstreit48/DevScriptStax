import { RouteObject } from 'react-router-dom';

import Scalability from '@/routes/individual/modularized/BackEnd/WebServers/CoreConcepts/Advanced/Scalability';
import PerformanceAndHardening from '@/routes/individual/modularized/BackEnd/WebServers/CoreConcepts/Advanced/PerformanceAndHardening';
import Observability from '@/routes/individual/modularized/BackEnd/WebServers/CoreConcepts/Advanced/Observability';

const Advanced: RouteObject[] = [
  ...Scalability,
  ...PerformanceAndHardening,
  ...Observability,
];

export default Advanced;
