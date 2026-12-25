import { RouteObject } from 'react-router-dom';

import IbmCloud from '@/routes/individual/topics/CloudOps/cloudProviders/enterprise/ibmCloud';
import OracleCloud from '@/routes/individual/topics/CloudOps/cloudProviders/enterprise/oracleCloud';

const Enterprise: RouteObject[] = [
  ...IbmCloud,
  ...OracleCloud,
];

export default Enterprise;
