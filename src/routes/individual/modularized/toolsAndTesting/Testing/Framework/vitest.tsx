import { RouteObject } from "react-router-dom";

// import Vitest from '@/pages/mainTabs/TestingPages/VitestTesting';
// import VitestCode from '@/pages/TestingPages/VitestTestingCode';
import Basics from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest/basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest/advanced';

const vitest: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default vitest;