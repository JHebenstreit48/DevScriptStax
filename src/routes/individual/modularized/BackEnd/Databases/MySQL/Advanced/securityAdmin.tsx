import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const UsersPrivileges = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/securityAdmin/usersPrivileges'));
const SSLTLS = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/securityAdmin/sslTLS'));
const AuditLogging = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/securityAdmin/auditLogging'));

const SecurityAdmin: RouteObject[] = [
  {
    path: '/mysql/advanced/security-admin/users-privileges',
    element: <UsersPrivileges />,
  },
  {
    path: '/mysql/advanced/security-admin/ssl-tls',
    element: <SSLTLS />,
  },
  {
    path: '/mysql/advanced/security-admin/audit-logging',
    element: <AuditLogging />,
  },
];

export default SecurityAdmin;
