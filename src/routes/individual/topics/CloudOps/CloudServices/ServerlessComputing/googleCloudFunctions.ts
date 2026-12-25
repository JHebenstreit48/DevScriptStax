import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/ServerlessComputing/GoogleCloudFunctions/Advanced';

const GoogleCloudFunctions: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default GoogleCloudFunctions;
