import { RouteObject } from 'react-router-dom';

import Performance from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Advanced/Performance';
import SecurityAndAccess from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Advanced/SecurityAndAccess';
import DataAndState from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Advanced/DataAndState';
import Integrations from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Advanced/Integrations';
import CostAndScaling from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Advanced/CostAndScaling';
import Workflows from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Advanced/Workflows';

const Advanced: RouteObject[] = [
  ...Performance,
  ...SecurityAndAccess,
  ...DataAndState,
  ...Integrations,
  ...CostAndScaling,
  ...Workflows,
];

export default Advanced;
