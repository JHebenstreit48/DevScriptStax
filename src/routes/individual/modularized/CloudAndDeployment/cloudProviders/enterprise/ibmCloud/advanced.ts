import { RouteObject } from 'react-router-dom';

import AiData from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced/aiData';
import Kubernetes from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced/kubernetes';
import Automation from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced/automation';

const Advanced: RouteObject[] = [
  ...AiData,
  ...Kubernetes,
  ...Automation,
];

export default Advanced;
