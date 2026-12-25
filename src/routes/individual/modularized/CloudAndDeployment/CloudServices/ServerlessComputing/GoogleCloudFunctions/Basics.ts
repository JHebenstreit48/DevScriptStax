import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics/Setup';
import RuntimeAndConfig from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics/RuntimeAndConfig';
import Triggers from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics/Triggers';
import Deploys from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics/Deploys';
import Observability from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics/Observability';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...RuntimeAndConfig,
  ...Triggers,
  ...Deploys,
  ...Observability,
];

export default Basics;
