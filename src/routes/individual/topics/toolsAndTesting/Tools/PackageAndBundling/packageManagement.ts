import { RouteObject } from 'react-router-dom';

import Yarn from '@/routes/individual/topics/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/yarn';
import Pnpm from '@/routes/individual/topics/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/pnpm';

const PackageManagement: RouteObject[] = [
  ...Yarn,
  ...Pnpm,
];

export default PackageManagement;
