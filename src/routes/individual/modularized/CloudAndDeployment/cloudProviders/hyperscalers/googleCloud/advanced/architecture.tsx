import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HighAvailability = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/architecture/highAvailability'));
const CloudRunAndServerless = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/architecture/cloudRunAndServerless'));
const GKE = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/architecture/gke'));

const Architecture: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/google-cloud/advanced/architecture/high-availability',
    element: <HighAvailability />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/advanced/architecture/cloud-run-and-serverless',
    element: <CloudRunAndServerless />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/advanced/architecture/gke',
    element: <GKE />,
  },
];

export default Architecture;
