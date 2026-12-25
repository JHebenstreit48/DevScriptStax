import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Basics/Fundamentals';
import CLIAndWorkflow from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Basics/CLIAndWorkflow';
import Dockerfiles from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Basics/Dockerfiles';
import Compose from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Basics/Compose';
import BuildAndRegistry from '@/routes/individual/modularized/toolsAndTesting/Tools/Containerization/Docker/Basics/BuildAndRegistry';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CLIAndWorkflow,
  ...Dockerfiles,
  ...Compose,
  ...BuildAndRegistry,
];

export default Basics;
