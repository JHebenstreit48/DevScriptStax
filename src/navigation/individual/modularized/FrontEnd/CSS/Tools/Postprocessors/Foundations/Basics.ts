import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/Foundations/Basics/fundamentals';
import Ecosystem from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/Foundations/Basics/ecosystem';
import Integration from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/Foundations/Basics/integration';
import CoreTasks from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/Foundations/Basics/coreTasks';
import Optimization from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Postprocessors/Foundations/Basics/optimization';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Ecosystem,
    Integration,
    CoreTasks,
    Optimization,
  ],
};

export default Basics;
