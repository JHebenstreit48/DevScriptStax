import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/Frameworks/RubyOnRails/Basics/fundamentals';
import RoutingControllers from '@/navigation/individual/modularized/BackEnd/Frameworks/RubyOnRails/Basics/routingControllers';
import ModelsAR from '@/navigation/individual/modularized/BackEnd/Frameworks/RubyOnRails/Basics/modelsAR';
import ViewsForms from '@/navigation/individual/modularized/BackEnd/Frameworks/RubyOnRails/Basics/viewsForms';
import AssetsConfig from '@/navigation/individual/modularized/BackEnd/Frameworks/RubyOnRails/Basics/assetsConfig';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    RoutingControllers,
    ModelsAR,
    ViewsForms,
    AssetsConfig,
  ],
};

export default Basics;
