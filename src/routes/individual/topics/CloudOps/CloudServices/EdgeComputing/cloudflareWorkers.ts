import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/CloudflareWorkers/Advanced';

const CloudflareWorkers: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default CloudflareWorkers;
