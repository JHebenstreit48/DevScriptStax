import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Advanced';

const TSLint: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default TSLint;
