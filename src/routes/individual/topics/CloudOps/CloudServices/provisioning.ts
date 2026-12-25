import { RouteObject } from 'react-router-dom';

import ServerlessFramework from '@/routes/individual/topics/CloudOps/CloudServices/Provisioning/serverlessFramework';
import AWSCDK from '@/routes/individual/topics/CloudOps/CloudServices/Provisioning/awscdk';
import AWSSAM from '@/routes/individual/topics/CloudOps/CloudServices/Provisioning/awssam';

const Provisioning: RouteObject[] = [
  ...ServerlessFramework,
  ...AWSCDK,
  ...AWSSAM,
];

export default Provisioning;
