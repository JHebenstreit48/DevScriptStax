import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/Editors/VSCode/Basics/fundamentals';
import Editing from '@/navigation/individual/modularized/toolsAndTesting/Tools/Editors/VSCode/Basics/editing';
import Workspace from '@/navigation/individual/modularized/toolsAndTesting/Tools/Editors/VSCode/Basics/workspace';
import Extensions from '@/navigation/individual/modularized/toolsAndTesting/Tools/Editors/VSCode/Basics/extensions';
import BuiltIn from '@/navigation/individual/modularized/toolsAndTesting/Tools/Editors/VSCode/Basics/builtIn';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Editing,
    Workspace,
    Extensions,
    BuiltIn,
  ],
};

export default Basics;
