import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DockerImages = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/AdvancedTopics/DockerImages'));
const WebSockets = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/AdvancedTopics/WebSockets'));
const Backups = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/AdvancedTopics/Backups'));
const DockerAndWebSockets = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/AdvancedTopics/dockerAndWebSockets'));

const AdvancedTopics: RouteObject[] = [
  {
    path: '/render/advanced/advanced-topics/docker-images',
    element: <DockerImages />,
  },
  {
    path: '/render/advanced/advanced-topics/websockets',
    element: <WebSockets />,
  },
  {
    path: '/render/advanced/advanced-topics/backups',
    element: <Backups />,
  },
  {
    path: '/render/advanced/advanced-topics/docker-and-websockets',
    element: <DockerAndWebSockets />,
  },
];

export default AdvancedTopics;
