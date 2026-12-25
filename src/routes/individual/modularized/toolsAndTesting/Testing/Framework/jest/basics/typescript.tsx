import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const TsOrBabelJest = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/basics/typescript/tsOrBabelJest'));
const TypesConfig = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/basics/typescript/typesConfig'));

const Typescript: RouteObject[] = [
  {
    path: '/testing/framework/jest/basics/typescript/ts-or-babel-jest',
    element: <TsOrBabelJest />,
  },
  {
    path: '/testing/framework/jest/basics/typescript/types-config',
    element: <TypesConfig />,
  },
];

export default Typescript;
