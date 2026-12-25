import { RouteObject } from 'react-router-dom';

import Architecture from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/architecture';
import Automation from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/automation';
import SecurityCDN from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/securityCDN';

const Advanced: RouteObject[] = [
  ...Architecture,
  ...Automation,
  ...SecurityCDN,
];

export default Advanced;
