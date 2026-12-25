import { RouteObject } from 'react-router-dom';

import Gateways from '@/routes/individual/modularized/BackEnd/APIs/Advanced/Gateways';
import Caching from '@/routes/individual/modularized/BackEnd/APIs/Advanced/Caching';
import RateLimiting from '@/routes/individual/modularized/BackEnd/APIs/Advanced/RateLimiting';
import Versioning from '@/routes/individual/modularized/BackEnd/APIs/Advanced/Versioning';
import Webhooks from '@/routes/individual/modularized/BackEnd/APIs/Advanced/Webhooks';

const Advanced: RouteObject[] = [
  ...Gateways,
  ...Caching,
  ...RateLimiting,
  ...Versioning,
  ...Webhooks,
];

export default Advanced;
