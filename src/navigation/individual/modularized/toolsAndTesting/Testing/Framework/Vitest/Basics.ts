import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Vitest/Basics/fundamentals';
import Authoring from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Vitest/Basics/authoring';
import Mocking from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Vitest/Basics/mocking';
import Environments from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Vitest/Basics/environments';
import TypeScript from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Vitest/Basics/typescript';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Authoring,
    Mocking,
    Environments,
    TypeScript,
  ],
};

export default Basics;
