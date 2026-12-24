import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Jest/Basics/fundamentals';
import Authoring from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Jest/Basics/authoring';
import Mocking from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Jest/Basics/mocking';
import TypeScript from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Jest/Basics/typescript';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Authoring,
    Mocking,
    TypeScript,
  ],
};

export default Basics;
