import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HcloudK8s = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced/kubernetes/hcloudK8s'));
const DockerOnHetzner = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced/kubernetes/dockerOnHetzner'));

const Kubernetes: RouteObject[] = [
  {
    path: '/cloud-providers/vps/hetzner-cloud/advanced/kubernetes/hcloud-k8s',
    element: <HcloudK8s />,
  },
  {
    path: '/cloud-providers/vps/hetzner-cloud/advanced/kubernetes/docker-on-hetzner',
    element: <DockerOnHetzner />,
  },
];

export default Kubernetes;
