import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Tools/editors/vsCode/basics/fundamentals';
import Editing from '@/routes/individual/modularized/toolsAndTesting/Tools/editors/vsCode/basics/editing';
import Workspace from '@/routes/individual/modularized/toolsAndTesting/Tools/editors/vsCode/basics/workspace';
import Extensions from '@/routes/individual/modularized/toolsAndTesting/Tools/editors/vsCode/basics/extensions';
import BuiltIn from '@/routes/individual/modularized/toolsAndTesting/Tools/editors/vsCode/basics/builtIn';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Editing,
  ...Workspace,
  ...Extensions,
  ...BuiltIn,
];

export default Basics;
