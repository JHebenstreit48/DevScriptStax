import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/EnvVariables/Basics/fundamentals';
import Loading from '@/navigation/individual/modularized/toolsAndTesting/Tools/EnvVariables/Basics/loading';
import Scopes from '@/navigation/individual/modularized/toolsAndTesting/Tools/EnvVariables/Basics/scopes';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Loading,
    Scopes,
  ],
};

export default Basics;
