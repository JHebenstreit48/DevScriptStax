import { RouteObject } from 'react-router-dom';

import MergingAndHistory from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Git/Advanced/MergingAndHistory';
import Tools from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Git/Advanced/Tools';
import PerformanceAndSecurity from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Git/Advanced/PerformanceAndSecurity';
import RemotePlatforms from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Git/Advanced/RemotePlatforms';

const Advanced: RouteObject[] = [
  ...MergingAndHistory,
  ...Tools,
  ...PerformanceAndSecurity,
  ...RemotePlatforms,
];

export default Advanced;
