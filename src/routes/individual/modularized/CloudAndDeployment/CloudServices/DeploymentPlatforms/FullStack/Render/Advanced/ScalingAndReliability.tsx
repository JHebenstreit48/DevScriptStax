import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Scaling = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/ScalingAndReliability/Scaling'));
const HealthChecks = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/ScalingAndReliability/HealthChecks'));
const ZeroDowntimeDeploys = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/ScalingAndReliability/ZeroDowntimeDeploys'));
const HealthAndZeroDowntime = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/ScalingAndReliability/healthAndZeroDowntime'));

const ScalingAndReliability: RouteObject[] = [
  {
    path: '/render/advanced/scaling-reliability/scaling',
    element: <Scaling />,
  },
  {
    path: '/render/advanced/scaling-reliability/health-checks',
    element: <HealthChecks />,
  },
  {
    path: '/render/advanced/scaling-reliability/zero-downtime',
    element: <ZeroDowntimeDeploys />,
  },
  {
    path: '/render/advanced/scaling-reliability/health-and-zero-downtime',
    element: <HealthAndZeroDowntime />,
  },
];

export default ScalingAndReliability;
