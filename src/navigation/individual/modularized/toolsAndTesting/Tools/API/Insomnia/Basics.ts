import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Insomnia/Basics/fundamentals';
import Requests from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Insomnia/Basics/requests';
import Workspaces from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Insomnia/Basics/workspaces';
import Debugging from '@/navigation/individual/modularized/toolsAndTesting/Tools/API/Insomnia/Basics/debugging';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Requests,
    Workspaces,
    Debugging,
  ],
};

export default Basics;
