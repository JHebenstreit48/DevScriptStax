import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Basics/Setup';
import EditorsAndCLI from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Basics/EditorsAndCLI';
import TypesAndTS from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Basics/TypesAndTS';
import Workflow from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Basics/Workflow';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...EditorsAndCLI,
  ...TypesAndTS,
  ...Workflow,
];

export default Basics;
