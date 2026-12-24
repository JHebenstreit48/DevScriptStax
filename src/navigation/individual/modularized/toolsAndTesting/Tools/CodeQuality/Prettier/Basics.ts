import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Basics/setup';
import EditorsCLI from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Basics/editorsCLI';
import Languages from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Basics/languages';
import Workflow from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Basics/workflow';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    EditorsCLI,
    Languages,
    Workflow,
  ],
};

export default Basics;
