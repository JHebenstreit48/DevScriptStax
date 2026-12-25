import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Advanced';

const StandardJS: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default StandardJS;
