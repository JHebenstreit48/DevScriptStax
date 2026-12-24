import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Basics/fundamentals';
import ConfigBasics from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Basics/configBasics';
import Frameworks from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Basics/frameworks';
import PluginsEditors from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Basics/pluginsEditors';
import Workflow from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Basics/workflow';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ConfigBasics,
    Frameworks,
    PluginsEditors,
    Workflow,
  ],
};

export default Basics;
