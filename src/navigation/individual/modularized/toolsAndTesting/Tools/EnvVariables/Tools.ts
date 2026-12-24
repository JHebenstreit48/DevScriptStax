import type { Subpage } from '@/types/navigation';

import FileLoaders from '@/navigation/individual/modularized/toolsAndTesting/Tools/EnvVariables/Tools/fileLoaders';
import CLIHelpers from '@/navigation/individual/modularized/toolsAndTesting/Tools/EnvVariables/Tools/cliHelpers';
import Workflow from '@/navigation/individual/modularized/toolsAndTesting/Tools/EnvVariables/Tools/workflow';

const Tools: Subpage = {
  name: 'Tools',
  subpages: [
    FileLoaders,
    CLIHelpers,
    Workflow,
  ],
};

export default Tools;
