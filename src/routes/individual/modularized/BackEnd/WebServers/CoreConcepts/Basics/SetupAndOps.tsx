import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ServerOSChoices = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Basics/SetupAndOps/ServerOSChoices'));
const PackageManagersAndUpdates = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Basics/SetupAndOps/PackageManagersAndUpdates'));
const DirectoryLayoutAndDocRoots = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Basics/SetupAndOps/DirectoryLayoutAndDocRoots'));
const ServiceManagement = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Basics/SetupAndOps/ServiceManagement'));
const ConfigurationFilesAndIncludes = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Basics/SetupAndOps/ConfigurationFilesAndIncludes'));

const SetupAndOps: RouteObject[] = [
  {
    path: '/core-concepts/basics/setup-ops/server-os-choices',
    element: <ServerOSChoices />,
  },
  {
    path: '/core-concepts/basics/setup-ops/package-managers-updates',
    element: <PackageManagersAndUpdates />,
  },
  {
    path: '/core-concepts/basics/setup-ops/directory-layout-doc-roots',
    element: <DirectoryLayoutAndDocRoots />,
  },
  {
    path: '/core-concepts/basics/setup-ops/service-management-systemd',
    element: <ServiceManagement />,
  },
  {
    path: '/core-concepts/basics/setup-ops/config-files-and-includes',
    element: <ConfigurationFilesAndIncludes />,
  },
];

export default SetupAndOps;
