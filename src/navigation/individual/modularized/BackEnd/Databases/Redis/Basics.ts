import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/Databases/Redis/Basics/fundamentals';
import DataStructures from '@/navigation/individual/modularized/BackEnd/Databases/Redis/Basics/dataStructures';
import WorkingWithData from '@/navigation/individual/modularized/BackEnd/Databases/Redis/Basics/workingWithData';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    DataStructures,
    WorkingWithData,
  ],
};

export default Basics;
