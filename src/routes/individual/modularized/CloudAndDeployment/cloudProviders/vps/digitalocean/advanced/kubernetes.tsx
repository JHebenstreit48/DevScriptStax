import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DOKS = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/kubernetes/doks'));
const ContainerRegistry = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/kubernetes/containerRegistry'));

const Kubernetes: RouteObject[] = [
  {
    path: '/cloud-providers/vps/digitalocean/advanced/kubernetes/doks',
    element: <DOKS />,
  },
  {
    path: '/cloud-providers/vps/digitalocean/advanced/kubernetes/container-registry',
    element: <ContainerRegistry />,
  },
];

export default Kubernetes;
