import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const UsersGroupsRoles = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/iam/usersGroupsRoles'));
const PoliciesAndPermissions = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/iam/policiesAndPermissions'));

const Iam: RouteObject[] = [
  {
    path: '/cloud-providers/hyperscalers/aws/basics/iam/users-groups-roles',
    element: <UsersGroupsRoles />,
  },
  {
    path: '/cloud-providers/hyperscalers/aws/basics/iam/policies-and-permissions',
    element: <PoliciesAndPermissions />,
  },
];

export default Iam;
