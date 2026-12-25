import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const TwelveFactorConfig = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/advanced/patterns/twelveFactorConfig'));
const RuntimeInjection = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/advanced/patterns/runtimeInjection'));

const Patterns: RouteObject[] = [
  {
    path: '/environment/advanced/patterns/twelve-factor-config',
    element: <TwelveFactorConfig />,
  },
  {
    path: '/environment/advanced/patterns/runtime-injection',
    element: <RuntimeInjection />,
  },
];

export default Patterns;
