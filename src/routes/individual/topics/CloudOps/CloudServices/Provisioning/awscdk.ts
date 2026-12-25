import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSCDK/Advanced';

const AWSCDK: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default AWSCDK;
