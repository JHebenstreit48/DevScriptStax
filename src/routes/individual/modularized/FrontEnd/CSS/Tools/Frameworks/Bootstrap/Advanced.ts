import { RouteObject } from "react-router-dom";

import Theming from '@/routes/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/Theming';
import JavaScript from '@/routes/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/JavaScript';
import Performance from '@/routes/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/Performance';
import A11yAndRTL from '@/routes/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/A11yAndRTL';
import Components from '@/routes/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/components';

const Advanced: RouteObject[] = [
  ...Theming,
  ...JavaScript,
  ...Performance,
  ...A11yAndRTL,
  ...Components,
];

export default Advanced;
