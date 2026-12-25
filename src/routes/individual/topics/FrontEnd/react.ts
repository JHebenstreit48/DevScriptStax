import { RouteObject } from "react-router-dom";

import Basics from '@/routes/individual/modularized/FrontEnd/React/Basics';
import Intermediate from '@/routes/individual/modularized/FrontEnd/React/Intermediate';
import Advanced from '@/routes/individual/modularized/FrontEnd/React/Advanced';
import ToolsAndTesting from '@/routes/individual/modularized/FrontEnd/React/ToolsAndTesting';

const React: RouteObject[] = [
   ...Basics, 
   ...Intermediate,
   ...Advanced,
   ...ToolsAndTesting,
];

export default React;