import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Basics';
import Advanced from '@/routes/individual/modularized/CloudAndDeployment/CloudServices/EdgeComputing/AkamaiEdgeWorkers/Advanced';

const AkamaiEdgeWorkers: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default AkamaiEdgeWorkers;
