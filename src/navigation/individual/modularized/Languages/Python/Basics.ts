import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/Python/Basics/Fundamentals';
import CoreConcepts from '@/navigation/individual/modularized/Languages/Python/Basics/CoreConcepts';
import FilesAndData from '@/navigation/individual/modularized/Languages/Python/Basics/FilesAndData';

const Basics: Subpage = {
  name: "Basics",
  subpages: [
    Fundamentals,
    CoreConcepts,
    FilesAndData
  ],
};

export default Basics;