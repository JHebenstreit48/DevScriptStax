import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Basics/Setup';
import Rules from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Basics/Rules';
import TypeAware from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Basics/TypeAware';
import Workflow from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Basics/Workflow';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...Rules,
  ...TypeAware,
  ...Workflow,
];

export default Basics;
