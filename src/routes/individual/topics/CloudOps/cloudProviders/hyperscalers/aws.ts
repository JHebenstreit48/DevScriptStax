import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced';

const Aws: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Aws;
