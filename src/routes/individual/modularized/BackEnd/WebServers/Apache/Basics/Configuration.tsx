import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BasicConfiguration = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Basics/Configuration/BasicConfiguration'));
const VirtualHosts = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Basics/Configuration/VirtualHosts'));
const HtaccessGuide = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Basics/Configuration/HtaccessGuide'));

const Configuration: RouteObject[] = [
  {
    path: '/apache/basics/configuration/basic-configuration',
    element: <BasicConfiguration />,
  },
  {
    path: '/apache/basics/configuration/virtual-hosts',
    element: <VirtualHosts />,
  },
  {
    path: '/apache/basics/configuration/htaccess-guide',
    element: <HtaccessGuide />,
  },
];

export default Configuration;
