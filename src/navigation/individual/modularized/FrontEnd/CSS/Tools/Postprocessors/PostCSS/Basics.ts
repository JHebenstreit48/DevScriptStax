import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/PostCSS/Basics/fundamentals';
import Configuration from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/PostCSS/Basics/configuration';
import CorePlugins from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/PostCSS/Basics/corePlugins';
import Workflow from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/PostCSS/Basics/workflow';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Configuration,
    CorePlugins,
    Workflow,
  ],
};

export default Basics;
