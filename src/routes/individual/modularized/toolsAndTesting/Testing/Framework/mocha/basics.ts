import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/mocha/basics/fundamentals';
import Authoring from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/mocha/basics/authoring';
import AssertionsSpies from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/mocha/basics/assertionsSpies';
import Typescript from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/mocha/basics/typescript';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Authoring,
  ...AssertionsSpies,
  ...Typescript,
];

export default Basics;
