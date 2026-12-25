import { RouteObject } from 'react-router-dom';

import Customization from '@/routes/individual/modularized/toolsAndTesting/Tools/editors/vsCode/advanced/customization';
import Workspaces from '@/routes/individual/modularized/toolsAndTesting/Tools/editors/vsCode/advanced/workspaces';
import TasksDebug from '@/routes/individual/modularized/toolsAndTesting/Tools/editors/vsCode/advanced/tasksDebug';
import Remote from '@/routes/individual/modularized/toolsAndTesting/Tools/editors/vsCode/advanced/remote';
import Performance from '@/routes/individual/modularized/toolsAndTesting/Tools/editors/vsCode/advanced/performance';

const Advanced: RouteObject[] = [
  ...Customization,
  ...Workspaces,
  ...TasksDebug,
  ...Remote,
  ...Performance,
];

export default Advanced;
