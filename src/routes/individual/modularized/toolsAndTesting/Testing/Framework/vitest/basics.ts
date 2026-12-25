import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest/basics/fundamentals';
import Authoring from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest/basics/authoring';
import Mocking from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest/basics/mocking';
import Environments from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest/basics/environments';
import Typescript from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest/basics/typescript';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Authoring,
  ...Mocking,
  ...Environments,
  ...Typescript,
];

export default Basics;
