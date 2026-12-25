import { RouteObject } from 'react-router-dom';

import Plugins from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Advanced/Plugins';
import Packaging from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Advanced/Packaging';
import Workflows from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Advanced/Workflows';
import Security from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Advanced/Security';
import Observability from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/ServerlessFramework/Advanced/Observability';

const Advanced: RouteObject[] = [
  ...Plugins,
  ...Packaging,
  ...Workflows,
  ...Security,
  ...Observability,
];

export default Advanced;
