import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/Provisioning/AWSSAM/Advanced';

const AWSSAM: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default AWSSAM;
