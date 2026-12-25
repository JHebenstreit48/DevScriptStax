import type { Subpage } from '@/types/navigation';

import Foundations from '@/navigation/individual/modularized/FrontEnd/HTML/Images/Basics/foundations';
import SemanticsAndFormats from '@/navigation/individual/modularized/FrontEnd/HTML/Images/Basics/semanticsAndFormats';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Foundations,
    SemanticsAndFormats,
  ],
};

export default Basics;
