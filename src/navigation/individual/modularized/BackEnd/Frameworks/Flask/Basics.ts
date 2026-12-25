import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/BackEnd/Frameworks/Flask/Basics/fundamentals';
import Routing from '@/navigation/individual/modularized/BackEnd/Frameworks/Flask/Basics/routing';
import MiddlewareHooks from '@/navigation/individual/modularized/BackEnd/Frameworks/Flask/Basics/middlewareHooks';
import DataForms from '@/navigation/individual/modularized/BackEnd/Frameworks/Flask/Basics/dataForms';
import TemplatesStatic from '@/navigation/individual/modularized/BackEnd/Frameworks/Flask/Basics/templatesStatic';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Routing,
    MiddlewareHooks,
    DataForms,
    TemplatesStatic,
  ],
};

export default Basics;
