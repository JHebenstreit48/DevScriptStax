import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SecurityCenter = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/securityCDN/securityCenter'));
const CDN = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/securityCDN/cdn'));

const SecurityCDN: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/advanced/security-cdn/security-center',
    element: <SecurityCenter />,
  },
  {
    path: '/cloud-providers/hyperscalers/alibaba-cloud/advanced/security-cdn/cdn',
    element: <CDN />,
  },
];

export default SecurityCDN;
