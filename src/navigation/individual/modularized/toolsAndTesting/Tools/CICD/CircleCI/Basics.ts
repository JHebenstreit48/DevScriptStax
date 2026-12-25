import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/CircleCI/Basics/fundamentals';
import CircleCiSetup from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/CircleCI/Basics/circleCiSetup';
import JobsAndWorkflows from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/CircleCI/Basics/jobsAndWorkflows';
import Pipelines from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/CircleCI/Basics/pipelines';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CircleCiSetup,
    JobsAndWorkflows,
    Pipelines,
  ],
};

export default Basics;
