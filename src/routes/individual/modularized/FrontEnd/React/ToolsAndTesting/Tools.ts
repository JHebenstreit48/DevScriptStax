import { RouteObject } from 'react-router-dom';

import IconsAndAssets from '@/routes/individual/modularized/FrontEnd/React/ToolsAndTesting/Tools/IconsAndAssets';
import Utilities from '@/routes/individual/modularized/FrontEnd/React/ToolsAndTesting/Tools/Utilities';
import StylingHelpers from '@/routes/individual/modularized/FrontEnd/React/ToolsAndTesting/Tools/StylingHelpers';

const Tools: RouteObject[] = [
  ...IconsAndAssets,
  ...Utilities,
  ...StylingHelpers,
];

export default Tools;
