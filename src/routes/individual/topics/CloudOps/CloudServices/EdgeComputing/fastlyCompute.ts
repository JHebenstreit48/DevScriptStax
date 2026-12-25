import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/FastlyCompute/Advanced';

const FastlyCompute: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default FastlyCompute;
