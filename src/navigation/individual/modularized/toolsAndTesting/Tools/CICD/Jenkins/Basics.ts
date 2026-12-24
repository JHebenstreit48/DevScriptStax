import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/Jenkins/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/Jenkins/Basics/setup';
import Pipelines from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/Jenkins/Basics/pipelines';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    Pipelines,
  ],
};

export default Basics;
