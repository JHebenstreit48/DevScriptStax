import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced';

const AlibabaCloud: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default AlibabaCloud;
