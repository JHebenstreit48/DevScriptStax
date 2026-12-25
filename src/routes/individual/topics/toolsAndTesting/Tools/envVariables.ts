import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/advanced';
import Tools from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/tools';

const EnvVariables: RouteObject[] = [
  ...Basics,
  ...Advanced,
  ...Tools,
];

export default EnvVariables;
