import { RouteObject } from 'react-router-dom';

import ESLint from '@/routes/individual/topics/toolsAndTesting/Tools/CodeQuality/esLint';
import Prettier from '@/routes/individual/topics/toolsAndTesting/Tools/CodeQuality/prettier';
import TSLint from '@/routes/individual/topics/toolsAndTesting/Tools/CodeQuality/tsLint';
import StandardJS from '@/routes/individual/topics/toolsAndTesting/Tools/CodeQuality/standardJS';

const CodeQuality: RouteObject[] = [
  ...ESLint,
  ...Prettier,
  ...TSLint,
  ...StandardJS,
];

export default CodeQuality;
