import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HighAvailability = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/architecture/highAvailability'));
const ServerlessLambda = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/architecture/serverlessLambda'));
const MicroservicesECSEKS = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/architecture/microservicesECSEKS'));

const Architecture: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/aws/advanced/architecture/high-availability',
    element: <HighAvailability />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/advanced/architecture/serverless-lambda',
    element: <ServerlessLambda />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/advanced/architecture/microservices-ecs-eks',
    element: <MicroservicesECSEKS />,
  },
];

export default Architecture;
