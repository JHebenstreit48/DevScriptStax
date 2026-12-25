import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Tailwind/Basics/fundamentals';
import ConfigBasics from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Tailwind/Basics/configBasics';
import Layout from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Tailwind/Basics/layout';
import TypographyAndColor from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Tailwind/Basics/typographyAndColor';
import Components from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Tailwind/Basics/components';
import WorkflowAndDX from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Tailwind/Basics/workflowAndDX';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ConfigBasics,
    Layout,
    TypographyAndColor,
    Components,
    WorkflowAndDX,
  ],
};

export default Basics;
