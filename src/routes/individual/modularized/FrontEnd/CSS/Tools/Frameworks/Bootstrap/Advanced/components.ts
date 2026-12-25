import { RouteObject } from 'react-router-dom';

import OverlaysJS from '@/routes/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/components/overlaysJS';
import NavigationJS from '@/routes/individual/modularized/FrontEnd/CSS/Tools/Frameworks/Bootstrap/Advanced/components/navigationJS';

const Components: RouteObject[] = [
  ...OverlaysJS,
  ...NavigationJS,
];

export default Components;
