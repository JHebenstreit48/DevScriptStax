import { RouteObject } from 'react-router-dom';

import Modules from '@/routes/individual/modularized/BackEnd/WebServers/Apache/Advanced/Modules';
import SecurityAndHardening from '@/routes/individual/modularized/BackEnd/WebServers/Apache/Advanced/SecurityAndHardening';
import PerformanceAndTuning from '@/routes/individual/modularized/BackEnd/WebServers/Apache/Advanced/PerformanceAndTuning';

const Advanced: RouteObject[] = [
  ...Modules,
  ...SecurityAndHardening,
  ...PerformanceAndTuning,
];

export default Advanced;
