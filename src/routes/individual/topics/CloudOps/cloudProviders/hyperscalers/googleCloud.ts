import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced';

const GoogleCloud: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default GoogleCloud;
