import { RouteObject } from 'react-router-dom';

import Architecture from '@/routes/individual/modularized/BackEnd/Stacks/MERN/Advanced/Architecture';
import Security from '@/routes/individual/modularized/BackEnd/Stacks/MERN/Advanced/Security';
import Performance from '@/routes/individual/modularized/BackEnd/Stacks/MERN/Advanced/Performance';
import RealtimeAndFiles from '@/routes/individual/modularized/BackEnd/Stacks/MERN/Advanced/RealtimeAndFiles';
import CICDAndOps from '@/routes/individual/modularized/BackEnd/Stacks/MERN/Advanced/CICDAndOps';

const Advanced: RouteObject[] = [
  ...Architecture,
  ...Security,
  ...Performance,
  ...RealtimeAndFiles,
  ...CICDAndOps,
];

export default Advanced;
