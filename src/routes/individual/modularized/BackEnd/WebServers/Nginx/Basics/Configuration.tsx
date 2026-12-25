import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BasicConfiguration = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Basics/Configuration/BasicConfiguration'));
const ServerBlocks = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Basics/Configuration/ServerBlocks'));
const CustomErrorPages = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Basics/Configuration/CustomErrorPages'));

const Configuration: RouteObject[] = [
  {
    path: '/nginx/basics/configuration/basic-configuration',
    element: <BasicConfiguration />,
  },
  {
    path: '/nginx/basics/configuration/server-blocks',
    element: <ServerBlocks />,
  },
  {
    path: '/nginx/basics/configuration/custom-error-pages',
    element: <CustomErrorPages />,
  },
];

export default Configuration;
