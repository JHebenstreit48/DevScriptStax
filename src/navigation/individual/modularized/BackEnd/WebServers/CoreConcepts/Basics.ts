import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/WebServers/CoreConcepts/Basics/fundamentals';
import SetupOps from '@/navigation/individual/modularized/BackEnd/WebServers/CoreConcepts/Basics/setupOps';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    SetupOps,
  ],
};

export default Basics;
