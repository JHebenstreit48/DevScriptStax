import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Basics/fundamentals';
import CorePatterns from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Basics/corePatterns';
import Components from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Basics/components';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CorePatterns,
    Components,
  ],
};

export default Basics;
