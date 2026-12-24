import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringMain/Basics/fundamentals';
import DIAOP from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringMain/Basics/diAOP';
import DataCore from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringMain/Basics/dataCore';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    DIAOP,
    DataCore,
  ],
};

export default Basics;
