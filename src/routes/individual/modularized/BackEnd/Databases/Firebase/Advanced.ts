import { RouteObject } from 'react-router-dom';

import DataModelingAndPerformance from '@/routes/individual/modularized/BackEnd/Databases/Firebase/Advanced/DataModelingAndPerformance';
import OfflinePatterns from '@/routes/individual/modularized/BackEnd/Databases/Firebase/Advanced/OfflinePatterns';
import RulesAndEmulator from '@/routes/individual/modularized/BackEnd/Databases/Firebase/Advanced/RulesAndEmulator';
import AdminSDK from '@/routes/individual/modularized/BackEnd/Databases/Firebase/Advanced/AdminSDK';
import CostOptimization from '@/routes/individual/modularized/BackEnd/Databases/Firebase/Advanced/CostOptimization';

const Advanced: RouteObject[] = [
  ...DataModelingAndPerformance,
  ...OfflinePatterns,
  ...RulesAndEmulator,
  ...AdminSDK,
  ...CostOptimization,
];

export default Advanced;
