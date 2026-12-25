import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Basics/Fundamentals';
import ConfigBasics from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Basics/ConfigBasics';
import Frameworks from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Basics/Frameworks';
import PluginsAndEditors from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Basics/PluginsAndEditors';
import Workflow from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Basics/Workflow';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...ConfigBasics,
  ...Frameworks,
  ...PluginsAndEditors,
  ...Workflow,
];

export default Basics;
