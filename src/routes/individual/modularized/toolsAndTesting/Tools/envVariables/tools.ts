import { RouteObject } from 'react-router-dom';

import FileLoaders from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/tools/fileLoaders';
import CliHelpers from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/tools/cliHelpers';
import Workflow from '@/routes/individual/modularized/toolsAndTesting/Tools/envVariables/tools/workflow';

const Tools: RouteObject[] = [
  ...FileLoaders,
  ...CliHelpers,
  ...Workflow,
];

export default Tools;
