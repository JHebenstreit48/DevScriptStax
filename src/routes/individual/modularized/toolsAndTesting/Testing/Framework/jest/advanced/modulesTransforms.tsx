import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ESMVsCJS = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/advanced/modulesTransforms/esmVsCJS'));
const ModuleMappers = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/advanced/modulesTransforms/moduleMappers'));

const ModulesTransforms: RouteObject[] = [
  {
    path: '/testing/framework/jest/advanced/modules-transforms/esm-vs-cjs',
    element: <ESMVsCJS />,
  },
  {
    path: '/testing/framework/jest/advanced/modules-transforms/module-mappers',
    element: <ModuleMappers />,
  },
];

export default ModulesTransforms;
