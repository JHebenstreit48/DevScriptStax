import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/basics/fundamentals';
import Loading from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/basics/loading';
import Scopes from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/basics/scopes';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Loading,
  ...Scopes,
];

export default Basics;
