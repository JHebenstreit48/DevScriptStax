import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/Ruby/Basics/fundamentals';
import DataErrors from '@/navigation/individual/modularized/Languages/Ruby/Basics/dataErrors';
import ProjectSetup from '@/navigation/individual/modularized/Languages/Ruby/Basics/projectSetup';
import IoUtils from '@/navigation/individual/modularized/Languages/Ruby/Basics/ioUtils';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    DataErrors,
    ProjectSetup,
    IoUtils,
  ],
};

export default Basics;
