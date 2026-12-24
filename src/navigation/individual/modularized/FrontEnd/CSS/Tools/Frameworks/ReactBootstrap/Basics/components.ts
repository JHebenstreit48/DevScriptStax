import type { Subpage } from '@/types/navigation';

import Layout from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Basics/components/layout';
import Navigation from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Basics/components/navigation';
import Overlays from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Basics/components/overlays';
import Data from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Basics/components/data';
import Feedback from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Basics/components/feedback';
import Forms from '@/navigation/individual/modularized/FrontEnd/CSS/Tools/Frameworks/ReactBootstrap/Basics/components/forms';

const Components: Subpage = {
  name: 'Components',
  subpages: [
    Layout,
    Navigation,
    Overlays,
    Data,
    Feedback,
    Forms,
  ],
};

export default Components;
