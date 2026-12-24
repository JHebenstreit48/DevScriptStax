import type { Subpage } from '@/types/navigation';

import PluginsReuse from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/Jenkins/Advanced/pluginsReuse';
import AgentsDistributed from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/Jenkins/Advanced/agentsDistributed';
import Security from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/Jenkins/Advanced/security';
import PerfScale from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/Jenkins/Advanced/perfScale';
import DebugTroubleshoot from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/Jenkins/Advanced/debugTroubleshoot';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    PluginsReuse,
    AgentsDistributed,
    Security,
    PerfScale,
    DebugTroubleshoot,
  ],
};

export default Advanced;
