import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const LKE = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/advanced/kubernetes/lke'));
const DockerOnLinode = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/linode/advanced/kubernetes/dockerOnLinode'));

const Kubernetes: RouteObject[] = [
  {
    path: '/cloud-providers/vps/linode/advanced/kubernetes/lke',
    element: <LKE />,
  },
  {
    path: '/cloud-providers/vps/linode/advanced/kubernetes/docker-on-linode',
    element: <DockerOnLinode />,
  },
];

export default Kubernetes;
