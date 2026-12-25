import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const LogsAndMetrics = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/Observability/LogsAndMetrics'));
const Debugging = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/Observability/Debugging'));
const AlertsAndNotifications = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/Observability/AlertsAndNotifications'));
const LogsMetricsDebugging = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/CloudServices/DeploymentPlatforms/FullStack/Render/Advanced/Observability/logsMetricsDebugging'));

const Observability: RouteObject[] = [
  {
    path: '/render/advanced/observability/logs-metrics',
    element: <LogsAndMetrics />,
  },
  {
    path: '/render/advanced/observability/debugging',
    element: <Debugging />,
  },
  {
    path: '/render/advanced/observability/alerts',
    element: <AlertsAndNotifications />,
  },
  {
    path: '/render/advanced/observability/logs-metrics-debugging',
    element: <LogsMetricsDebugging />,
  },
];

export default Observability;
