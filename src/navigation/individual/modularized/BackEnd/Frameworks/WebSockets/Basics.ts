import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/Frameworks/WebSockets/Basics/fundamentals';
import Implementation from '@/navigation/individual/modularized/BackEnd/Frameworks/WebSockets/Basics/implementation';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Implementation,
  ],
};

export default Basics;
