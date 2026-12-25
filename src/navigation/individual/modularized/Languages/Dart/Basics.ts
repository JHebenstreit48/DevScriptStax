import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/Dart/Basics/fundamentals';
import Language from '@/navigation/individual/modularized/Languages/Dart/Basics/language';
import Control from '@/navigation/individual/modularized/Languages/Dart/Basics/control';
import Functions from '@/navigation/individual/modularized/Languages/Dart/Basics/functions';
import Collections from '@/navigation/individual/modularized/Languages/Dart/Basics/collections';
import NullSafety from '@/navigation/individual/modularized/Languages/Dart/Basics/nullSafety';
import OOP from '@/navigation/individual/modularized/Languages/Dart/Basics/oop';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Language,
    Control,
    Functions,
    Collections,
    NullSafety,
    OOP,
  ],
};

export default Basics;
