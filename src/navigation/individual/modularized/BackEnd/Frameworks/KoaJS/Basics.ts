import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/Frameworks/KoaJS/Basics/fundamentals';
import Routing from '@/navigation/individual/modularized/BackEnd/Frameworks/KoaJS/Basics/routing';
import Middleware from '@/navigation/individual/modularized/BackEnd/Frameworks/KoaJS/Basics/middleware';
import DataBody from '@/navigation/individual/modularized/BackEnd/Frameworks/KoaJS/Basics/dataBody';
import TemplatesStatic from '@/navigation/individual/modularized/BackEnd/Frameworks/KoaJS/Basics/templatesStatic';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Routing,
    Middleware,
    DataBody,
    TemplatesStatic,
  ],
};

export default Basics;
