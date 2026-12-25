import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BuildVsRuntime = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/basics/scopes/buildVsRuntime'));
const ClientVsServer = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/envVariables/basics/scopes/clientVsServer'));

const Scopes: RouteObject[] = [
  {
    path: '/environment/basics/scopes/build-vs-runtime',
    element: <BuildVsRuntime />,
  },
  {
    path: '/environment/basics/scopes/client-vs-server',
    element: <ClientVsServer />,
  },
];

export default Scopes;
