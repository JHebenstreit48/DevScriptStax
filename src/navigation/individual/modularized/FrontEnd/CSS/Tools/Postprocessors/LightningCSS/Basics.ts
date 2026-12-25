import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/LightningCSS/Basics/fundamentals';
import Integration from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/LightningCSS/Basics/integration';
import Features from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/LightningCSS/Basics/features';
import Workflow from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/LightningCSS/Basics/workflow';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Integration,
    Features,
    Workflow,
  ],
};

export default Basics;
