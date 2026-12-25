import { RouteObject } from 'react-router-dom';

import CloudflareWorkers from '@/routes/individual/topics/CloudOps/CloudServices/EdgeComputing/cloudflareWorkers';
import FastlyCompute from '@/routes/individual/topics/CloudOps/CloudServices/EdgeComputing/fastlyCompute';
import AkamaiEdgeWorkers from '@/routes/individual/topics/CloudOps/CloudServices/EdgeComputing/akamaiEdgeWorkers';

const EdgeComputing: RouteObject[] = [
  ...CloudflareWorkers,
  ...FastlyCompute,
  ...AkamaiEdgeWorkers,
];

export default EdgeComputing;
