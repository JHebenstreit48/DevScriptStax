import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Basics/setup';
import Rules from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Basics/rules';
import TypeAware from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Basics/typeAware';
import Workflow from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Basics/workflow';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    Rules,
    TypeAware,
    Workflow,
  ],
};

export default Basics;
