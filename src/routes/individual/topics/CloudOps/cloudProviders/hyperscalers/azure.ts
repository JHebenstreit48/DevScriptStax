import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/azure/basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced';

const Azure: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Azure;
