import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Basics/setup';
import EditorsCLI from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Basics/editorsCLI';
import TypesTS from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Basics/typesTS';
import Workflow from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Basics/workflow';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    EditorsCLI,
    TypesTS,
    Workflow,
  ],
};

export default Basics;
