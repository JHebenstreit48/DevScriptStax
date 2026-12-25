import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/jest/basics/fundamentals';
import Authoring from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/jest/basics/authoring';
import Mocking from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/jest/basics/mocking';
import Typescript from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/jest/basics/typescript';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Authoring,
  ...Mocking,
  ...Typescript,
];

export default Basics;
