import type { Subpage } from '@/types/navigation';

const Kubernetes: Subpage = {
  name: 'Kubernetes & Containers',
  subpages: [
    {
      name: 'IKS (Kubernetes Service)',
      path: '/cloud-providers/enterprise/ibm-cloud/advanced/kubernetes/iks',
    },
    {
      name: 'OpenShift on IBM Cloud',
      path: '/cloud-providers/enterprise/ibm-cloud/advanced/kubernetes/openshift',
    },
  ],
};

export default Kubernetes;
