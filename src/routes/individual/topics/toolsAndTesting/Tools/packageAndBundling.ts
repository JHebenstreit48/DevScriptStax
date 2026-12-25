import { RouteObject } from 'react-router-dom';

import PackageManagement from '@/routes/individual/topics/toolsAndTesting/Tools/PackageAndBundling/packageManagement';
import Bundling from '@/routes/individual/topics/toolsAndTesting/Tools/PackageAndBundling/bundling';

const PackageAndBundling: RouteObject[] = [
  ...PackageManagement,
  ...Bundling,
];

export default PackageAndBundling;
