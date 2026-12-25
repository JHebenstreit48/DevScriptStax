import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Advanced';

const Prettier: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Prettier;
