import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced';

const IbmCloud: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default IbmCloud;
