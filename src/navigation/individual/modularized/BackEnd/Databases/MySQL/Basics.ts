import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/Databases/MySQL/Basics/fundamentals';
import SQLBasics from '@/navigation/individual/modularized/BackEnd/Databases/MySQL/Basics/sqlBasics';
import Querying from '@/navigation/individual/modularized/BackEnd/Databases/MySQL/Basics/querying';
import Joins from '@/navigation/individual/modularized/BackEnd/Databases/MySQL/Basics/joins';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    SQLBasics,
    Querying,
    Joins,
  ],
};

export default Basics;
