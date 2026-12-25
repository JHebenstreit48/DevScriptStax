import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Vercel/Advanced';

const Vercel: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Vercel;
