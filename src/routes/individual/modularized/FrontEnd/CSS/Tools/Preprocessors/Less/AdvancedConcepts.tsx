import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const OperationsAndColors = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Less/advanced/concepts/OperationsAndColors'));
const ImportsAndScope = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Less/advanced/concepts/ImportsAndScope'));

const AdvancedConcepts: RouteObject[] = [
  {
    path: '/css/tools/preprocessors/less/advanced/concepts/operations-colors',
    element: <OperationsAndColors />,
  },
  {
    path: '/css/tools/preprocessors/less/advanced/concepts/imports-scope',
    element: <ImportsAndScope />,
  },
];

export default AdvancedConcepts;
