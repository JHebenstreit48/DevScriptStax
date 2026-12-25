import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Advanced';

const ESLint: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default ESLint;
