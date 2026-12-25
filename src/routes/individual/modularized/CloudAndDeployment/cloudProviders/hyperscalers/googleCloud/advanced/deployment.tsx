import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CloudBuild = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/deployment/cloudBuild'));
const ArtifactRegistry = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/deployment/artifactRegistry'));

const Deployment: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/google-cloud/advanced/deployment/cloud-build',
    element: <CloudBuild />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/advanced/deployment/artifact-registry',
    element: <ArtifactRegistry />,
  },
];

export default Deployment;
