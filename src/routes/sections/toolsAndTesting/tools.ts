import { RouteObject } from "react-router-dom";

import API from '@/routes/individual/topics/toolsAndTesting/Tools/api';
import CICD from '@/routes/individual/topics/toolsAndTesting/Tools/cicd';
// import CodeQuality from '@/routes/individual/topics/Tools/codeQuality';
// import PackageAndBundling from '@/routes/individual/topics/Tools/packageAndBundling';
import Containerization from '@/routes/individual/topics/toolsAndTesting/Tools/containerization';
import CodeQuality from '@/routes/individual/topics/toolsAndTesting/Tools/codeQuality';
import PackageAndBundling from '@/routes/individual/topics/toolsAndTesting/Tools/packageAndBundling';
import Devtools from '@/routes/individual/topics/toolsAndTesting/Tools/devtools';
import Editors from '@/routes/individual/topics/toolsAndTesting/Tools/editors';
import EnvVariables from '@/routes/individual/topics/toolsAndTesting/Tools/envVariables';

const tools: RouteObject[] = [
  ...API,
  ...CICD,
  // ...CodeQuality,
  // ...PackageAndBundling,
  ...Containerization,
  ...CodeQuality,
  ...PackageAndBundling,
  ...Devtools,
  ...Editors,
  ...EnvVariables,
];

export default tools;