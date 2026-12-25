import { RouteObject } from 'react-router-dom';

import Architecture from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/architecture';
import Automation from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/automation';
import Security from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/security';

const Advanced: RouteObject[] = [
  ...Architecture,
  ...Automation,
  ...Security,
];

export default Advanced;
