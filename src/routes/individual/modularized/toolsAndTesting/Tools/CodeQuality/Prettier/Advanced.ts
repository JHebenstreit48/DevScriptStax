import { RouteObject } from 'react-router-dom';

import Integrations from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Advanced/Integrations';
import Performance from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Advanced/Performance';
import PluginsAndExt from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Advanced/PluginsAndExt';
import Monorepos from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Advanced/Monorepos';
import SecurityAndPolicy from '@/routes/individual/modularized/toolsAndTesting/Tools/CodeQuality/Prettier/Advanced/SecurityAndPolicy';

const Advanced: RouteObject[] = [
  ...Integrations,
  ...Performance,
  ...PluginsAndExt,
  ...Monorepos,
  ...SecurityAndPolicy,
];

export default Advanced;
