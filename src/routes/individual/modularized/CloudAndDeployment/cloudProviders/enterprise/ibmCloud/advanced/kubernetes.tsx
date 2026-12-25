import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IKS = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced/kubernetes/iks'));
const OpenShift = lazy(() => import('@/pages/mainTabs/CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced/kubernetes/openshift'));

const Kubernetes: RouteObject[] = [
  {
    path: '/cloud-providers/enterprise/ibm-cloud/advanced/kubernetes/iks',
    element: <IKS />,
  },
  {
    path: '/cloud-providers/enterprise/ibm-cloud/advanced/kubernetes/openshift',
    element: <OpenShift />,
  },
];

export default Kubernetes;
