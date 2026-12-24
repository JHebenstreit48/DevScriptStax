import type { Subpage } from '@/types/navigation';

import Customization from '@/navigation/individual/modularized/toolsAndTesting/Tools/Editors/VSCode/Advanced/customization';
import Workspaces from '@/navigation/individual/modularized/toolsAndTesting/Tools/Editors/VSCode/Advanced/workspaces';
import TasksDebug from '@/navigation/individual/modularized/toolsAndTesting/Tools/Editors/VSCode/Advanced/tasksDebug';
import Remote from '@/navigation/individual/modularized/toolsAndTesting/Tools/Editors/VSCode/Advanced/remote';
import Performance from '@/navigation/individual/modularized/toolsAndTesting/Tools/Editors/VSCode/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Customization,
    Workspaces,
    TasksDebug,
    Remote,
    Performance,
  ],
};

export default Advanced;
