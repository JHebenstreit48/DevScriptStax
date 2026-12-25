import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced';

const OracleCloud: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default OracleCloud;
