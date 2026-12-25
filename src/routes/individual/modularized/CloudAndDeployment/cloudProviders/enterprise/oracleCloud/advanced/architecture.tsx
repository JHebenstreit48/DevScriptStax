import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HighAvailability = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/architecture/highAvailability'));
const OKE = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/architecture/oke'));

const Architecture: RouteObject[] = [
  {
    path: '/cloud-providers/enterprise/oracle-cloud/advanced/architecture/high-availability',
    element: <HighAvailability />,
  },
  {
    path: '/cloud-providers/enterprise/oracle-cloud/advanced/architecture/oke',
    element: <OKE />,
  },
];

export default Architecture;
