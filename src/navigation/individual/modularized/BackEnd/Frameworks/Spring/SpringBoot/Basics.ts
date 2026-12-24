import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Basics/fundamentals';
import Config from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Basics/config';
import WebMVC from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Basics/webMVC';
import DataSpring from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Basics/dataSpring';
import ViewsStatic from '@/navigation/individual/modularized/BackEnd/Frameworks/Spring/SpringBoot/Basics/viewsStatic';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Config,
    WebMVC,
    DataSpring,
    ViewsStatic,
  ],
};

export default Basics;
