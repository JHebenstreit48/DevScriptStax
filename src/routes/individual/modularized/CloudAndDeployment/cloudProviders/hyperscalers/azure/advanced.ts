import { RouteObject } from 'react-router-dom';

import Architecture from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/architecture';
import InfrastructureAsCode from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/infrastructureAsCode';
import Security from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/security';
import Deployment from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/deployment';

const Advanced: RouteObject[] = [
  ...Architecture,
  ...InfrastructureAsCode,
  ...Security,
  ...Deployment,
];

export default Advanced;
