import { RouteObject } from 'react-router-dom';

import Performance from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/FirebaseFunctions/Advanced/Performance';
import Security from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/FirebaseFunctions/Advanced/Security';
import Integrations from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/FirebaseFunctions/Advanced/Integrations';
import Architecture from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/FirebaseFunctions/Advanced/Architecture';
import CostAndQuotas from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/FirebaseFunctions/Advanced/CostAndQuotas';

const Advanced: RouteObject[] = [
  ...Performance,
  ...Security,
  ...Integrations,
  ...Architecture,
  ...CostAndQuotas,
];

export default Advanced;
