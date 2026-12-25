import { RouteObject } from 'react-router-dom';

import Tools from '@/routes/individual/modularized/FrontEnd/React/ToolsAndTesting/Tools';
import Testing from '@/routes/individual/modularized/FrontEnd/React/ToolsAndTesting/Testing';

const ToolsAndTesting: RouteObject[] = [
  ...Tools,
  ...Testing,
];

export default ToolsAndTesting;
