import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ModuleSystem = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Advanced/Modules/ModuleSystem'));
const CommonModules = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Advanced/Modules/CommonModules'));
const EnableAndDisableModules = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Advanced/Modules/EnableAndDisableModules'));
const CustomModules = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Advanced/Modules/CustomModules'));

const Modules: RouteObject[] = [
  {
    path: '/apache/advanced/modules/module-system',
    element: <ModuleSystem />,
  },
  {
    path: '/apache/advanced/modules/common-modules',
    element: <CommonModules />,
  },
  {
    path: '/apache/advanced/modules/enable-disable-modules',
    element: <EnableAndDisableModules />,
  },
  {
    path: '/apache/advanced/modules/custom-modules',
    element: <CustomModules />,
  },
];

export default Modules;
