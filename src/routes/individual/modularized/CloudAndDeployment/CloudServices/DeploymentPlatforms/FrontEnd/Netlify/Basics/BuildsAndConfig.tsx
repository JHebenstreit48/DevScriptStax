import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BuildSettings = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Basics/BuildsAndConfig/BuildSettings'));
const EnvVarsAndSecrets = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FrontEnd/Netlify/Basics/BuildsAndConfig/EnvVarsAndSecrets'));

const BuildsAndConfig: RouteObject[] = [
  {
    path: '/cloud-services/deployment/front-end/netlify/basics/builds-config/build-settings',
    element: <BuildSettings />,
  },
  {
    path: '/cloud-services/deployment/front-end/netlify/basics/builds-config/env-vars-secrets',
    element: <EnvVarsAndSecrets />,
  },
];

export default BuildsAndConfig;
