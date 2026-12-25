import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const GuardedMixinsLogic = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Less/advanced/bestPractices/guardedMixinsLogic'));
const ExtendMerge = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Less/advanced/bestPractices/extendMerge'));
const ToolingBuildIntegration = lazy(() => import('@/pages/mainTabs/FrontEnd/CSS/Tools/Preprocessors/Less/advanced/bestPractices/toolingBuildIntegration'));

const BestPractices: RouteObject[] = [
  {
    path: '/css/tools/preprocessors/less/advanced/best-practices/guarded-mixins-logic',
    element: <GuardedMixinsLogic />,
  },
  {
    path: '/css/tools/preprocessors/less/advanced/best-practices/extend-merge',
    element: <ExtendMerge />,
  },
  {
    path: '/css/tools/preprocessors/less/advanced/best-practices/tooling-build-integration',
    element: <ToolingBuildIntegration />,
  },
];

export default BestPractices;
