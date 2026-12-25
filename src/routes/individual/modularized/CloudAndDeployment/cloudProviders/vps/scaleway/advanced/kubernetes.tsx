import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Kapsule = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/advanced/kubernetes/kapsule'));
const ContainerRegistry = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/scaleway/advanced/kubernetes/containerRegistry'));

const Kubernetes: RouteObject[] = [
  {
    path: '/cloud-providers/vps/scaleway/advanced/kubernetes/kapsule',
    element: <Kapsule />,
  },
  {
    path: '/cloud-providers/vps/scaleway/advanced/kubernetes/container-registry',
    element: <ContainerRegistry />,
  },
];

export default Kubernetes;
