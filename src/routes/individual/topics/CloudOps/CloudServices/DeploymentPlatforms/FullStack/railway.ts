import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Railway/Advanced';

const Railway: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Railway;
