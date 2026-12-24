import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/Databases/SQLLite/Basics/fundamentals';
import SQLBasics from '@/navigation/individual/modularized/BackEnd/Databases/SQLLite/Basics/sqlBasics';
import Using from '@/navigation/individual/modularized/BackEnd/Databases/SQLLite/Basics/using';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    SQLBasics,
    Using,
  ],
};

export default Basics;
