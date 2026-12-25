import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Dotenv = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/tools/fileLoaders/dotenv'));
const DotenvExpand = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/tools/fileLoaders/dotenvExpand'));

const FileLoaders: RouteObject[] = [
  {
    path: '/environment/tools/file-loaders/dotenv',
    element: <Dotenv />,
  },
  {
    path: '/environment/tools/file-loaders/dotenv-expand',
    element: <DotenvExpand />,
  },
];

export default FileLoaders;
