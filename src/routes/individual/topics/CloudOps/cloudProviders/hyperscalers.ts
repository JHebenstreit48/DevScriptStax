import { RouteObject } from 'react-router-dom';

import Aws from '@/routes/individual/topics/CloudOps/cloudProviders/hyperscalers/aws';
import GoogleCloud from '@/routes/individual/topics/CloudOps/cloudProviders/hyperscalers/googleCloud';
import Azure from '@/routes/individual/topics/CloudOps/cloudProviders/hyperscalers/azure';
import AlibabaCloud from '@/routes/individual/topics/CloudOps/cloudProviders/hyperscalers/alibabaCloud';

const Hyperscalers: RouteObject[] = [
  ...Aws,
  ...GoogleCloud,
  ...Azure,
  ...AlibabaCloud,
];

export default Hyperscalers;
