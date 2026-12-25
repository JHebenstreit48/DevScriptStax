import { RouteObject } from 'react-router-dom';

import Performance from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Advanced/Performance';
import SecurityAndAccess from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Advanced/SecurityAndAccess';
import DataAndState from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Advanced/DataAndState';
import Integrations from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Advanced/Integrations';
import CostAndScaling from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Advanced/CostAndScaling';
import Workflows from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Advanced/Workflows';

const Advanced: RouteObject[] = [
  ...Performance,
  ...SecurityAndAccess,
  ...DataAndState,
  ...Integrations,
  ...CostAndScaling,
  ...Workflows,
];

export default Advanced;
