import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RolesAndMembers = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/iam/rolesAndMembers'));
const ServiceAccounts = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/iam/serviceAccounts'));

const Iam: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/google-cloud/basics/iam/roles-and-members',
    element: <RolesAndMembers />,
  },
  {
    path: '/cloud-providers/hyperscalers/google-cloud/basics/iam/service-accounts',
    element: <ServiceAccounts />,
  },
];

export default Iam;
