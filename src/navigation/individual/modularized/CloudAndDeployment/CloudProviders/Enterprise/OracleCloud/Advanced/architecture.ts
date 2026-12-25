import type { Subpage } from '@/types/navigation';

const Architecture: Subpage = {
  name: 'Architecture',
  subpages: [
    {
      name: 'High Availability & Fault Domains',
      path: '/cloud-providers/enterprise/oracle-cloud/advanced/architecture/high-availability',
    },
    {
      name: 'OKE (Kubernetes Engine)',
      path: '/cloud-providers/enterprise/oracle-cloud/advanced/architecture/oke',
    },
  ],
};

export default Architecture;
