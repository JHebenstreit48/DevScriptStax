import { RouteObject } from 'react-router-dom';

import Performance from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Advanced/Performance';
import SecurityAndAccess from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Advanced/SecurityAndAccess';
import DurableObjects from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Advanced/DurableObjects';
import Integrations from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Advanced/Integrations';
import CostAndScaling from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Advanced/CostAndScaling';

const Advanced: RouteObject[] = [
  ...Performance,
  ...SecurityAndAccess,
  ...DurableObjects,
  ...Integrations,
  ...CostAndScaling,
];

export default Advanced;
