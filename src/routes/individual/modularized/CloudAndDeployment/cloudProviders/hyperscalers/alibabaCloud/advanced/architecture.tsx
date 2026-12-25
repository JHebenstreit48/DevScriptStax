import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HighAvailability = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/architecture/highAvailability'));
const ACKKubernetes = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/architecture/ackKubernetes'));

const Architecture: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/advanced/architecture/high-availability',
    element: <HighAvailability />,
  },
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/advanced/architecture/ack-kubernetes',
    element: <ACKKubernetes />,
  },
];

export default Architecture;
