import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Basics/Setup';
import EditorsAndCLI from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Basics/EditorsAndCLI';
import Languages from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Basics/Languages';
import Workflow from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Basics/Workflow';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...EditorsAndCLI,
  ...Languages,
  ...Workflow,
];

export default Basics;
