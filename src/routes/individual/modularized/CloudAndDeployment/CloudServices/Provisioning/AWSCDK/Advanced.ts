import { RouteObject } from 'react-router-dom';

import Architecture from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Advanced/Architecture';
import Security from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Advanced/Security';
import Optimization from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Advanced/Optimization';
import Testing from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Advanced/Testing';
import MultiEnv from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Advanced/MultiEnv';

const Advanced: RouteObject[] = [
  ...Architecture,
  ...Security,
  ...Optimization,
  ...Testing,
  ...MultiEnv,
];

export default Advanced;
