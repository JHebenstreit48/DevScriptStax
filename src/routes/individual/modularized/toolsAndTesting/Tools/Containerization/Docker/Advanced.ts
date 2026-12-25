import { RouteObject } from 'react-router-dom';

import Networking from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced/Networking';
import VolumesAndStorage from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced/VolumesAndStorage';
import Security from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced/Security';
import Performance from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced/Performance';
import ComposeAdvanced from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced/ComposeAdvanced';
import DebugAndTroubleshoot from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Advanced/DebugAndTroubleshoot';

const Advanced: RouteObject[] = [
  ...Networking,
  ...VolumesAndStorage,
  ...Security,
  ...Performance,
  ...ComposeAdvanced,
  ...DebugAndTroubleshoot,
];

export default Advanced;
