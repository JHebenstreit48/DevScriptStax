import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DiscoveryRules = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/discoveryAndOrganization/discoveryRules'));
const CustomCollection = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/discoveryAndOrganization/customCollection'));

const DiscoveryAndOrganization: RouteObject[] = [
  {
    path: '/pytest/advanced/discovery-and-organization/discovery-rules',
    element: <DiscoveryRules />,
  },
  {
    path: '/pytest/advanced/discovery-and-organization/custom-collection',
    element: <CustomCollection />,
  },
];

export default DiscoveryAndOrganization;
