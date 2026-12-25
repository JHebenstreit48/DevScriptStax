import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ECS = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/coreServices/ecs'));
const OSS = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/coreServices/oss'));
const ApsaraDBRDS = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/coreServices/apsaradbRDS'));

const CoreServices: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/basics/core-services/ecs',
    element: <ECS />,
  },
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/basics/core-services/oss',
    element: <OSS />,
  },
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/basics/core-services/apsaradb-rds',
    element: <ApsaraDBRDS />,
  },
];

export default CoreServices;
