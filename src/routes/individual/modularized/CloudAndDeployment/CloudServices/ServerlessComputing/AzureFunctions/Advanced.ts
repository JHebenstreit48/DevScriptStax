import { RouteObject } from 'react-router-dom';

import Performance from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Advanced/Performance';
import NetworkingAndSecurity from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Advanced/NetworkingAndSecurity';
import Integrations from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Advanced/Integrations';
import Architecture from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Advanced/Architecture';
import CostAndScaling from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/AzureFunctions/Advanced/CostAndScaling';

const Advanced: RouteObject[] = [
  ...Performance,
  ...NetworkingAndSecurity,
  ...Integrations,
  ...Architecture,
  ...CostAndScaling,
];

export default Advanced;
