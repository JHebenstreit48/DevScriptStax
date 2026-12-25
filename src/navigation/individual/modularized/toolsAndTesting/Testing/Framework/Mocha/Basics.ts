import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Mocha/Basics/fundamentals';
import Authoring from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Mocha/Basics/authoring';
import AssertionsSpies from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Mocha/Basics/assertionsSpies';
import TypeScript from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Mocha/Basics/typescript';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Authoring,
    AssertionsSpies,
    TypeScript,
  ],
};

export default Basics;
