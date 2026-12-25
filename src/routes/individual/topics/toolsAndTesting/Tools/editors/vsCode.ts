import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/editors/vsCode/basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/editors/vsCode/advanced';

const VsCode: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default VsCode;
